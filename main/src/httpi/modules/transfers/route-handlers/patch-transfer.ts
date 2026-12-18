import type { Request, Response } from "express";

import {
  CustomError,
  NO_SUCH_FROM_ACCOUNT,
  NO_SUCH_TO_ACCOUNT,
  transfers,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import type { UpdateTransferBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { updateTransfer } = transfers;

export const patchTransfer = async (
  request: Request<{ transferID: string }, unknown, UpdateTransferBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { transferID } = request.params;

  const {
    amount,
    at,
    atTimezone,
    comments,
    confirmed,
    fromAccountID,
    toAccountID,
  } = request.body;

  const data = {
    amount,
    at,
    atTimezone,
    comments,
    confirmed,
    fromAccountID,
    toAccountID,
  };

  const result = await tryCatch(updateTransfer, {
    transferID,
    data: filterOutUndefinedEntries({ object: data }),
    userID,
  });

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
