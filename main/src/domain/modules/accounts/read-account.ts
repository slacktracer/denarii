import { accounts } from "../../../persistence/persistence.ts";
import type { ReadAccountInput } from "../../../types.ts";

export const readAccount = ({ accountID, userID }: ReadAccountInput) =>
  accounts.readAccount({ accountID, userID });
