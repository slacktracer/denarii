import express from "express";

import { deleteUserByID } from "./route-handlers/delete-user-by-id.ts";
import { getUserByID } from "./route-handlers/get-user-by-id.ts";
import { getUsers } from "./route-handlers/get-users.ts";
import { patchUser } from "./route-handlers/patch-user.ts";
import { postUser } from "./route-handlers/post-user.ts";

export const createRouter = () => {
  const usersRouter = express.Router();

  usersRouter.delete("/:userID", deleteUserByID);

  usersRouter.get("/", getUsers);

  usersRouter.get("/:userID", getUserByID);

  usersRouter.post("/", postUser);

  usersRouter.patch("/:userID", patchUser);

  return usersRouter;
};
