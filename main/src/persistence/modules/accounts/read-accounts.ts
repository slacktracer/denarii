import type { readAccountsParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readAccounts = async ({ userID }: readAccountsParameter) => {
  const accounts = await db.account.findMany({ where: { userID } });

  return accounts;
};
