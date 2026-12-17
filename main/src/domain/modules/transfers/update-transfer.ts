import { transfers } from "../../../persistence/persistence.js";
import type { updateTransferParameter } from "../../../types.js";
import { validateTransferRelatedEntities } from "./validate-transfer-related-entities.js";

export const updateTransfer = async ({
  transferID,
  data,
  userID,
}: updateTransferParameter) => {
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
