import { transfers } from "../../../persistence/persistence.js";
import type { createTransferParameter } from "../../../types.js";
import { validateTransferRelatedEntities } from "./validate-transfer-related-entities.js";

export const createTransfer = async ({
  data,
  userID,
}: createTransferParameter) => {
  const { fromAccountID, toAccountID } = data;

  await validateTransferRelatedEntities({ fromAccountID, toAccountID, userID });

  return transfers.createTransfer({
    data,
    userID,
  });
};
