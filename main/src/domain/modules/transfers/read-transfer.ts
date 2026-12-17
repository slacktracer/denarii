import { transfers } from "../../../persistence/persistence.js";
import type { readTransferParameter } from "../../../types.js";

export const readTransfer = ({ transferID, userID }: readTransferParameter) =>
  transfers.readTransfer({ transferID, userID });
