import { db } from "../../connect.js";

export const readOperations = async ({
  datetimeRange,
  userID,
}: {
  datetimeRange: (Date | undefined)[];
  userID: string;
}) => {
  const [from, to] = datetimeRange;

  const operations = await db.operation.findMany({
    include: {
      account: {
        select: {
          accountID: true,
          name: true,
        },
      },
      category: {
        select: {
          categoryID: true,
          name: true,
          group: {
            select: {
              groupID: true,
              name: true,
            },
          },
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

  return operations;
};
