import { operations } from "../../../persistence/persistence.ts";
import type { createOperationParameter } from "../../../types.ts";
import { validateOperationRelatedEntities } from "./validate-operation-related-entities.ts";

export const createOperation = async ({
  data,
  userID,
}: createOperationParameter) => {
  const { accountID, categoryID } = data;

  await validateOperationRelatedEntities({ accountID, categoryID, userID });

  return operations.createOperation({
    data,
    userID,
  });
};
