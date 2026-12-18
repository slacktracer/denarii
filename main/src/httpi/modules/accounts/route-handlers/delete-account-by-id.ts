import type { Request, Response } from "express";

import {
  ACCOUNT_HAS_OPERATION,
  ACCOUNT_HAS_TRANSFER,
  accounts,
  CustomError,
  NO_SUCH_ACCOUNT,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { deleteAccount } = accounts;

export const deleteAccountByID = async (
  request: Request<{ accountID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { accountID } = request.params;

  const result = await tryCatch(deleteAccount, {
    accountID,
    userID,
  });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_ACCOUNT) {
      response.status(404).json({ message: NO_SUCH_ACCOUNT.description });

      return;
    }

    if (result.data.id === ACCOUNT_HAS_OPERATION) {
      response.status(400).json({ message: ACCOUNT_HAS_OPERATION.description });

      return;
    }

    if (result.data.id === ACCOUNT_HAS_TRANSFER) {
      response.status(400).json({ message: ACCOUNT_HAS_TRANSFER.description });

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
