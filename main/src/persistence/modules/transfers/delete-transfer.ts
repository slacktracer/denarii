import type { deleteTransferParameter } from "../../../types.js";
import { db } from "../../connect.js";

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
