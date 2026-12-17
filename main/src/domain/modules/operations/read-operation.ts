import { operations } from "../../../persistence/persistence.js";
import type { readOperationParameter } from "../../../types.js";

export const readOperation = ({
  operationID,
  userID,
}: readOperationParameter) => operations.readOperation({ operationID, userID });
