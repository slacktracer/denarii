import { accounts } from "../../../persistence/persistence.ts";
import type { deleteAccountParameter } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import {
  ACCOUNT_HAS_OPERATION,
  ACCOUNT_HAS_TRANSFER,
  NO_SUCH_ACCOUNT,
} from "../../data/errors.ts";

export const deleteAccount = async ({
  accountID,
  userID,
}: deleteAccountParameter) => {
  const account = await accounts.readAccount({ accountID, userID });

  if (account === null) {
    throw new CustomError({ id: NO_SUCH_ACCOUNT });
  }

  const accountHasOperation = await accounts.accountHasOperation({ accountID });

  if (accountHasOperation) {
    throw new CustomError({ id: ACCOUNT_HAS_OPERATION });
  }

  const accountHasTransfer = await accounts.accountHasTransfer({ accountID });

  if (accountHasTransfer) {
    throw new CustomError({ id: ACCOUNT_HAS_TRANSFER });
  }

  const { deletedAccount } = await accounts.deleteAccount({
    accountID,
    userID,
  });

  return { deletedAccount };
};
