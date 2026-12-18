import { transfers } from "../../../persistence/persistence.ts";
import type { ReadTransferInput } from "../../../types.ts";

export const readTransfer = ({ transferID, userID }: ReadTransferInput) =>
  transfers.readTransfer({ transferID, userID });
