import type { readAccountsParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readAccounts = async ({ userID }: readAccountsParameter) => {
  const accounts = await db.account.findMany({ where: { userID } });

  return accounts;
};
