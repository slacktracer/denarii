import express from "express";

import { deleteAccountByID } from "./route-handlers/delete-account-by-id.ts";
import { getAccountByID } from "./route-handlers/get-account-by-id.ts";
import { getAccounts } from "./route-handlers/get-accounts.ts";
import { patchAccount } from "./route-handlers/patch-account.ts";
import { postAccount } from "./route-handlers/post-account.ts";

export const createRouter = () => {
  const accountsRouter = express.Router();

  accountsRouter.delete("/:accountID", deleteAccountByID);

  accountsRouter.get("/", getAccounts);

  accountsRouter.get("/:accountID", getAccountByID);

  accountsRouter.post("/", postAccount);

  accountsRouter.patch("/:accountID", patchAccount);

  return accountsRouter;
};
