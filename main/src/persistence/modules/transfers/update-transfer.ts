import type { UpdateTransferInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const updateTransfer = async ({
  data,
  transferID,
  userID,
}: UpdateTransferInput) => {
  const { ...update } = data;

  const updatedTransfer = await db.transfer.update({
    data: {
      ...update,
    },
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

  return updatedTransfer;
};
