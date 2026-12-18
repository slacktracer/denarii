import { operations } from "../../../persistence/persistence.ts";
import type { ReadOperationsQueryInput } from "../../../types.ts";
import { isDateValid } from "../../functions/is-date-valid.ts";

export const readOperations = ({
  from,
  to,
  userID,
}: ReadOperationsQueryInput) => {
  const datetimeRange = [
    from !== undefined && isDateValid(from) ? new Date(from) : undefined,
    to !== undefined && isDateValid(to) ? new Date(to) : undefined,
  ];

  return operations.readOperations({
    datetimeRange,
    userID,
  });
};
