import { accounts } from "../../../persistence/persistence.ts";
import type { readAccountParameter } from "../../../types.ts";

export const readAccount = ({ accountID, userID }: readAccountParameter) =>
  accounts.readAccount({ accountID, userID });
