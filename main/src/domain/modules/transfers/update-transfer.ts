import { transfers } from "../../../persistence/persistence.ts";
import type { UpdateTransferInput } from "../../../types.ts";
import { validateTransferRelatedEntities } from "./validate-transfer-related-entities.ts";

export const updateTransfer = async ({
  transferID,
  data,
  userID,
}: UpdateTransferInput) => {
  const { fromAccountID, toAccountID } = data;

  await validateTransferRelatedEntities({ fromAccountID, toAccountID, userID });

  data.updatedAt = new Date();

  if (data.atTimezone !== undefined) {
    data.updatedAtTimezone = data.atTimezone;
  }

  return transfers.updateTransfer({
    transferID,
    data,
    userID,
  });
};
