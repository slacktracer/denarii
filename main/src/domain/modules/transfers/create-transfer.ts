import { transfers } from "../../../persistence/persistence.ts";
import type { createTransferParameter } from "../../../types.ts";
import { validateTransferRelatedEntities } from "./validate-transfer-related-entities.ts";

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
