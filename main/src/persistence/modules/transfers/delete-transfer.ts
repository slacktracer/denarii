import type { DeleteTransferInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteTransfer = async ({
  transferID,
  userID,
}: DeleteTransferInput) => {
  const result = await db.transfer.update({
    data: { deleted: true },
    where: {
      transferID,
      userID,
    },
  });

  return { deletedTransfer: result };
};
