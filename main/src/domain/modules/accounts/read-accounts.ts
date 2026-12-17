import { accounts } from "../../../persistence/persistence.js";
import type { readAccountsParameter } from "../../../types.js";

export const readAccounts = ({ userID }: readAccountsParameter) =>
  accounts.readAccounts({ userID });
