import express from "express";

import { deleteOperationByID } from "./route-handlers/delete-operation-by-id.ts";
import { getOperationByID } from "./route-handlers/get-operation-by-id.ts";
import { getOperations } from "./route-handlers/get-operations.ts";
import { patchOperation } from "./route-handlers/patch-operation.ts";
import { postOperation } from "./route-handlers/post-operation.ts";

export const createRouter = () => {
  const operationsRouter = express.Router();

  operationsRouter.delete("/:operationID", deleteOperationByID);

  operationsRouter.get("/", getOperations);

  operationsRouter.get("/:operationID", getOperationByID);

  operationsRouter.post("/:operationID", postOperation);

  operationsRouter.post("/", postOperation);

  operationsRouter.patch("/:operationID", patchOperation);

  return operationsRouter;
};
