import express from "express";

import { deleteGroupByID } from "./route-handlers/delete-group-by-id.ts";
import { getGroupByID } from "./route-handlers/get-group-by-id.ts";
import { getGroups } from "./route-handlers/get-groups.ts";
import { patchGroup } from "./route-handlers/patch-group.ts";
import { postGroup } from "./route-handlers/post-group.ts";

export const createRouter = () => {
  const groupsRouter = express.Router();

  groupsRouter.delete("/:groupID", deleteGroupByID);

  groupsRouter.get("/", getGroups);

  groupsRouter.get("/:groupID", getGroupByID);

  groupsRouter.post("/", postGroup);

  groupsRouter.patch("/:groupID", patchGroup);

  return groupsRouter;
};
