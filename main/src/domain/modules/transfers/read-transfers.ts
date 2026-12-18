import { transfers } from "../../../persistence/persistence.ts";
import type { ReadTransfersQueryInput } from "../../../types.ts";
import { isDateValid } from "../../functions/is-date-valid.ts";

export const readTransfers = ({
  from,
  to,
  userID,
}: ReadTransfersQueryInput) => {
  const datetimeRange = [
    from !== undefined && isDateValid(from) ? new Date(from) : undefined,
    to !== undefined && isDateValid(to) ? new Date(to) : undefined,
  ];

  return transfers.readTransfers({
    datetimeRange,
    userID,
  });
};
