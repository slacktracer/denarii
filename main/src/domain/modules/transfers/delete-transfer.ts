import { transfers } from "../../../persistence/persistence.ts";
import type { deleteTransferParameter } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_TRANSFER } from "../../data/errors.ts";

export const deleteTransfer = async ({
  transferID,
  userID,
}: deleteTransferParameter) => {
  const transfer = await transfers.readTransfer({ transferID, userID });

  if (transfer === null) {
    throw new CustomError({ id: NO_SUCH_TRANSFER });
  }

  const { deletedTransfer } = await transfers.deleteTransfer({
    transferID,
    userID,
  });

  return { deletedTransfer };
};
