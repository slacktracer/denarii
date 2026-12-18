import { operations } from "../../../persistence/persistence.ts";
import type { ReadOperationInput } from "../../../types.ts";

export const readOperation = ({ operationID, userID }: ReadOperationInput) =>
  operations.readOperation({ operationID, userID });
