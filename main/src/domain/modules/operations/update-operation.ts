import { operations } from "../../../persistence/persistence.js";
import type { updateOperationParameter } from "../../../types.js";
import { validateOperationRelatedEntities } from "./validate-operation-related-entities.js";

export const updateOperation = async ({
  operationID,
  data,
  userID,
}: updateOperationParameter) => {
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
