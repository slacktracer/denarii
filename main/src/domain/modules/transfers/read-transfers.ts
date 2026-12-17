import { transfers } from "../../../persistence/persistence.js";
import type { readTransfersParameter } from "../../../types.js";
import { isDateValid } from "../../functions/is-date-valid.js";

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
