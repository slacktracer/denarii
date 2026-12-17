import { accounts } from "../../../persistence/persistence.js";
import type { readAccountParameter } from "../../../types.js";

export const readAccount = ({ accountID, userID }: readAccountParameter) =>
  accounts.readAccount({ accountID, userID });
