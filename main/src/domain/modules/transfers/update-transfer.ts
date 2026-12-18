import { transfers } from "../../../persistence/persistence.ts";
import type { updateTransferParameter } from "../../../types.ts";
import { validateTransferRelatedEntities } from "./validate-transfer-related-entities.ts";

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
