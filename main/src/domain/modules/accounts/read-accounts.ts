import { accounts } from "../../../persistence/persistence.ts";
import type { ReadAccountsInput } from "../../../types.ts";

export const readAccounts = ({ userID }: ReadAccountsInput) =>
  accounts.readAccounts({ userID });
