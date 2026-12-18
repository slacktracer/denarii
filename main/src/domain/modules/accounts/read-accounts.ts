import { accounts } from "../../../persistence/persistence.ts";
import type { readAccountsParameter } from "../../../types.ts";

export const readAccounts = ({ userID }: readAccountsParameter) =>
  accounts.readAccounts({ userID });
