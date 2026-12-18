import { transfers } from "../../../persistence/persistence.ts";
import type { CreateTransferInput } from "../../../types.ts";
import { validateTransferRelatedEntities } from "./validate-transfer-related-entities.ts";

export const createTransfer = async ({ data, userID }: CreateTransferInput) => {
  const { fromAccountID, toAccountID } = data;

  await validateTransferRelatedEntities({ fromAccountID, toAccountID, userID });

  return transfers.createTransfer({
    data,
    userID,
  });
};
