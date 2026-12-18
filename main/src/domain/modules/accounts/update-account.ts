import { accounts } from "../../../persistence/persistence.ts";
import type { updateAccountParameter } from "../../../types.ts";

export const updateAccount = ({
  accountID,
  data,
  userID,
}: updateAccountParameter) =>
  accounts.updateAccount({
    accountID,
    data,
    userID,
  });
