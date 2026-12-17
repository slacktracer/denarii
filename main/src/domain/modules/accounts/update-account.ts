import { accounts } from "../../../persistence/persistence.js";
import type { updateAccountParameter } from "../../../types.js";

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
