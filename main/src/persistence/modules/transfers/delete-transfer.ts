import type { deleteTransferParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteTransfer = async ({
  transferID,
  userID,
}: deleteTransferParameter) => {
  const result = await db.transfer.update({
    data: { deleted: true },
    where: {
      transferID,
      userID,
    },
  });

  return { deletedTransfer: result };
};
