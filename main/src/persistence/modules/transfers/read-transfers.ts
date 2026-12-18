import { db } from "../../connect.ts";

export const readTransfers = async ({
  datetimeRange,
  userID,
}: {
  datetimeRange: (Date | undefined)[];
  userID: string;
}) => {
  const [from, to] = datetimeRange;

  const transfers = await db.transfer.findMany({
    include: {
      fromAccount: {
        select: {
          accountID: true,
          name: true,
        },
      },
      toAccount: {
        select: {
          accountID: true,
          name: true,
        },
      },
    },
    where: {
      at: {
        ...(from !== undefined && { gte: from }),
        ...(to !== undefined && { lte: to }),
      },
      deleted: false,
      userID,
    },
    orderBy: {
      at: "desc",
    },
  });

  return transfers;
};
