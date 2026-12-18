import { transfers } from "../../../persistence/persistence.ts";
import type { readTransfersParameter } from "../../../types.ts";
import { isDateValid } from "../../functions/is-date-valid.ts";

export const readTransfers = ({ from, to, userID }: readTransfersParameter) => {
  const datetimeRange = [
    typeof from === "string" && isDateValid(from) ? new Date(from) : undefined,
    typeof to === "string" && isDateValid(to) ? new Date(to) : undefined,
  ];

  return transfers.readTransfers({
    datetimeRange,
    userID,
  });
};
