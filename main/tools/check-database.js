// Read-only check of a live database (e.g. production after an upgrade).
// Runs the queries the API uses, inside a READ ONLY transaction.
// Usage: DATABASE_URL=... npm run check-database

import { PrismaClient } from "@prisma/client";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const db = new PrismaClient();

let failures = 0;

const check = async (name, run) => {
  try {
    const detail = await run();
    console.log(`OK    ${name}${detail === undefined ? "" : `: ${detail}`}`);
  } catch (error) {
    failures += 1;
    console.log(`FAIL  ${name}: ${error.message}`);
  }
};

const sumBy = (list, key) =>
  list.reduce((sums, item) => {
    sums[item[key]] = (sums[item[key]] || 0) + item.amount;
    return sums;
  }, {});

const now = new Date();
const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

try {
  await db.$transaction(
    async (tx) => {
      await tx.$executeRaw`SET TRANSACTION READ ONLY`;

      await check("server version", async () => {
        const [{ server_version }] = await tx.$queryRaw`SHOW server_version`;
        return server_version;
      });

      const [{ transaction_read_only }] =
        await tx.$queryRaw`SHOW transaction_read_only`;
      if (transaction_read_only !== "on") {
        throw new Error("the transaction is not read-only; stopping");
      }
      console.log("OK    transaction is read-only");

      const users = await tx.user.findMany();
      console.log(`OK    users: ${users.length}`);

      for (const { userID, username } of users) {
        const where = { userID };

        await check(
          `[${username}] accounts`,
          async () => (await tx.account.findMany({ where })).length,
        );

        await check(
          `[${username}] groups`,
          async () => (await tx.group.findMany({ where })).length,
        );

        await check(
          `[${username}] categories`,
          async () =>
            (
              await tx.category.findMany({
                include: { group: { select: { groupID: true, name: true } } },
                orderBy: { name: "asc" },
                where,
              })
            ).length,
        );

        await check(
          `[${username}] tag keys`,
          async () => (await tx.tagKey.findMany({ where })).length,
        );

        await check(
          `[${username}] tag values`,
          async () => (await tx.tagValue.findMany({ where })).length,
        );

        await check(
          `[${username}] operations, last 90 days`,
          async () =>
            (
              await tx.operation.findMany({
                include: {
                  account: { select: { accountID: true, name: true } },
                  category: {
                    select: {
                      categoryID: true,
                      group: { select: { groupID: true, name: true } },
                      name: true,
                    },
                  },
                },
                orderBy: { at: "desc" },
                where: {
                  at: { gte: ninetyDaysAgo, lte: now },
                  deleted: false,
                  userID,
                },
              })
            ).length,
        );

        await check(
          `[${username}] transfers, last 90 days`,
          async () =>
            (
              await tx.transfer.findMany({
                include: {
                  fromAccount: { select: { accountID: true, name: true } },
                  toAccount: { select: { accountID: true, name: true } },
                },
                orderBy: { at: "desc" },
                where: {
                  at: { gte: ninetyDaysAgo, lte: now },
                  deleted: false,
                  userID,
                },
              })
            ).length,
        );

        await check(`[${username}] balances (Prisma = SQL)`, async () => {
          // Same steps as calculate-balances.ts.
          const accounts = await tx.account.findMany({
            select: { accountID: true, initialAmount: true, name: true },
            where,
          });
          const operations = await tx.operation.findMany({
            select: { accountID: true, amount: true },
            where: { deleted: false, userID },
          });
          const transfers = await tx.transfer.findMany({
            select: { amount: true, fromAccountID: true, toAccountID: true },
            where: { deleted: false, userID },
          });

          const byAccount = sumBy(operations, "accountID");
          const out = sumBy(transfers, "fromAccountID");
          const into = sumBy(transfers, "toAccountID");

          const fromPrisma = Object.fromEntries(
            accounts.map(({ accountID, initialAmount }) => [
              accountID,
              initialAmount +
                (byAccount[accountID] || 0) -
                (out[accountID] || 0) +
                (into[accountID] || 0),
            ]),
          );

          const rows = await tx.$queryRaw`
            SELECT a.account_id::text AS id,
              a.initial_amount
              + COALESCE((SELECT sum(o.amount) FROM operation o
                  WHERE o.account_id = a.account_id AND NOT o.deleted
                    AND o.user_id = a.user_id), 0)
              - COALESCE((SELECT sum(t.amount) FROM transfer t
                  WHERE t.from_account_id = a.account_id AND NOT t.deleted
                    AND t.user_id = a.user_id), 0)
              + COALESCE((SELECT sum(t.amount) FROM transfer t
                  WHERE t.to_account_id = a.account_id AND NOT t.deleted
                    AND t.user_id = a.user_id), 0) AS total
            FROM account a
            WHERE a.user_id = ${userID}::uuid`;

          const mismatches = rows.filter(
            ({ id, total }) => Number(total) !== fromPrisma[id],
          );

          if (mismatches.length > 0 || rows.length !== accounts.length) {
            throw new Error(
              `${mismatches.length} of ${accounts.length} accounts differ`,
            );
          }

          return `${accounts.length} accounts match`;
        });
      }

      await check("row counts", async () => {
        const counts = {
          account: await tx.account.count(),
          category: await tx.category.count(),
          group: await tx.group.count(),
          operation: await tx.operation.count(),
          tag_key: await tx.tagKey.count(),
          tag_value: await tx.tagValue.count(),
          transfer: await tx.transfer.count(),
          user: await tx.user.count(),
        };
        return Object.entries(counts)
          .map(([table, count]) => `${table}=${count}`)
          .join(" ");
      });
    },
    { maxWait: 10_000, timeout: 120_000 },
  );
} catch (error) {
  failures += 1;
  console.log(`FAIL  transaction: ${error.message}`);
} finally {
  await db.$disconnect();
}

console.log(failures === 0 ? "\nAll checks passed." : `\n${failures} failed.`);
process.exit(failures === 0 ? 0 : 1);
