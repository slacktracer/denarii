import { operations } from "../../../persistence/persistence.ts";
import type { readOperationsParameter } from "../../../types.ts";
import { isDateValid } from "../../functions/is-date-valid.ts";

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
