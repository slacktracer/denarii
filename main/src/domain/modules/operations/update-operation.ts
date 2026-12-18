import { operations } from "../../../persistence/persistence.ts";
import type { UpdateOperationInput } from "../../../types.ts";
import { validateOperationRelatedEntities } from "./validate-operation-related-entities.ts";

export const updateOperation = async ({
  operationID,
  data,
  userID,
}: UpdateOperationInput) => {
  const { accountID, categoryID } = data;

  await validateOperationRelatedEntities({ accountID, categoryID, userID });

  data.updatedAt = new Date();

  if (data.atTimezone !== undefined) {
    data.updatedAtTimezone = data.atTimezone;
  }

  return operations.updateOperation({
    operationID,
    data,
    userID,
  });
};
