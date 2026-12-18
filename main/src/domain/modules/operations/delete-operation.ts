import { operations } from "../../../persistence/persistence.js";
import type { deleteOperationParameter } from "../../../types.js";
import { CustomError } from "../../custom-error.js";
import { NO_SUCH_OPERATION } from "../../data/errors.js";

export const deleteOperation = async ({
  operationID,
  userID,
}: deleteOperationParameter) => {
  const operation = await operations.readOperation({ operationID, userID });

  if (operation === null) {
    throw new CustomError({ id: NO_SUCH_OPERATION });
  }

  const { deletedOperation } = await operations.deleteOperation({
    operationID,
    userID,
  });

  return { deletedOperation };
};
