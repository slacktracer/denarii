import { transfers } from "../../../persistence/persistence.ts";
import type { readTransferParameter } from "../../../types.ts";

export const readTransfer = ({ transferID, userID }: readTransferParameter) =>
  transfers.readTransfer({ transferID, userID });
