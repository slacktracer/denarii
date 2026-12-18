import { operations } from "../../../persistence/persistence.ts";
import type { deleteOperationParameter } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_OPERATION } from "../../data/errors.ts";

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
