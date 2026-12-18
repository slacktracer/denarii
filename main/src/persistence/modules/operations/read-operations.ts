import type { ReadOperationsInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readOperations = async ({
  datetimeRange,
  userID,
}: ReadOperationsInput) => {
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
