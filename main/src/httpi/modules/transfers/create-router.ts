import express from "express";

import { deleteTransferByID } from "./route-handlers/delete-transfer-by-id.ts";
import { getTransferByID } from "./route-handlers/get-transfer-by-id.ts";
import { getTransfers } from "./route-handlers/get-transfers.ts";
import { patchTransfer } from "./route-handlers/patch-transfer.ts";
import { postTransfer } from "./route-handlers/post-transfer.ts";

export const createRouter = () => {
  const transfersRouter = express.Router();

  transfersRouter.delete("/:transferID", deleteTransferByID);

  transfersRouter.get("/", getTransfers);

  transfersRouter.get("/:transferID", getTransferByID);

  transfersRouter.post("/", postTransfer);

  transfersRouter.patch("/:transferID", patchTransfer);

  return transfersRouter;
};
