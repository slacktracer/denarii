import type { ReadAccountsInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readAccounts = async ({ userID }: ReadAccountsInput) => {
  const accounts = await db.account.findMany({ where: { userID } });

  return accounts;
};
