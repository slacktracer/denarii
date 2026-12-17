import { operations } from "../../../persistence/persistence.js";
import type { readOperationsParameter } from "../../../types.js";
import { isDateValid } from "../../functions/is-date-valid.js";

export const readOperations = ({
  from,
  to,
  userID,
}: readOperationsParameter) => {
  const datetimeRange = [
    typeof from === "string" && isDateValid(from) ? new Date(from) : undefined,
    typeof to === "string" && isDateValid(to) ? new Date(to) : undefined,
  ];

  return operations.readOperations({
    datetimeRange,
    userID,
  });
};
