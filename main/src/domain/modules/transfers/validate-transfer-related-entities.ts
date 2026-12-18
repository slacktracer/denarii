import { accounts } from "../../../persistence/persistence.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_FROM_ACCOUNT, NO_SUCH_TO_ACCOUNT } from "../../data/errors.ts";

export const validateTransferRelatedEntities = async ({
  fromAccountID,
  toAccountID,
  userID,
}: {
  fromAccountID?: string | undefined;
  toAccountID?: string | undefined;
  userID: string;
}) => {
  if (fromAccountID) {
    const accountExists = await accounts.doesAccountExists({
      accountID: fromAccountID,
      userID,
    });

    if (accountExists === false) {
      throw new CustomError({ id: NO_SUCH_FROM_ACCOUNT });
    }
  }

  if (toAccountID) {
    const accountExists = await accounts.doesAccountExists({
      accountID: toAccountID,
      userID,
    });

    if (accountExists === false) {
      throw new CustomError({ id: NO_SUCH_TO_ACCOUNT });
    }
  }
};
