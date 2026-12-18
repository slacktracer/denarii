import type { readTransferParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTransfer = async ({
  transferID,
  userID,
}: readTransferParameter) => {
  const transfer = await db.transfer.findUnique({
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
      transferID,
      userID,
    },
  });

  return transfer;
};
