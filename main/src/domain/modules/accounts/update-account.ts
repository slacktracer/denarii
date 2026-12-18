import { accounts } from "../../../persistence/persistence.ts";
import type { UpdateAccountInput } from "../../../types.ts";

export const updateAccount = ({
  accountID,
  data,
  userID,
}: UpdateAccountInput) =>
  accounts.updateAccount({
    accountID,
    data,
    userID,
  });
