import { operations } from "../../../persistence/persistence.ts";
import type { readOperationParameter } from "../../../types.ts";

export const readOperation = ({
  operationID,
  userID,
}: readOperationParameter) => operations.readOperation({ operationID, userID });
