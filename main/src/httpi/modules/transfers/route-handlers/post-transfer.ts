import type { Request, Response } from "express";

import {
  CustomError,
  NO_SUCH_FROM_ACCOUNT,
  NO_SUCH_TO_ACCOUNT,
  transfers,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import type { CreateTransferBody } from "../../../../types.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { createTransfer } = transfers;

export const postTransfer = async (
  request: Request<Record<string, string>, unknown, CreateTransferBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const {
    amount,
    at,
    atTimezone,
    comments,
    confirmed,
    createdAtTimezone,
    fromAccountID,
    toAccountID,
    transferID,
  } = request.body;

  const data = {
    amount,
    at,
    atTimezone,
    comments,
    confirmed,
    createdAtTimezone,
    fromAccountID,
    toAccountID,
    transferID,
  };

  const result = await tryCatch(createTransfer, { data, userID });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_FROM_ACCOUNT) {
      response.status(400).json({ message: NO_SUCH_FROM_ACCOUNT.description });

      return;
    }

    if (result.data.id === NO_SUCH_TO_ACCOUNT) {
      response.status(400).json({ message: NO_SUCH_TO_ACCOUNT.description });

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
