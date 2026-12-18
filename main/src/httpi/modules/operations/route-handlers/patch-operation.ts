import type { Request, Response } from "express";

import {
  CustomError,
  NO_SUCH_ACCOUNT,
  NO_SUCH_CATEGORY,
  operations,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import type { UpdateOperationBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { updateOperation } = operations;

export const patchOperation = async (
  request: Request<{ operationID: string }, unknown, UpdateOperationBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { operationID } = request.params;

  const {
    accountID,
    amount,
    amountPerUnit,
    at,
    atTimezone,
    categoryID,
    comments,
    confirmed,
    type,
    unitCount,
  } = request.body;

  const data = {
    accountID,
    amount,
    amountPerUnit,
    at,
    atTimezone,
    categoryID,
    comments,
    confirmed,
    type,
    unitCount,
  };

  const result = await tryCatch(updateOperation, {
    operationID,
    data: filterOutUndefinedEntries({ object: data }),
    userID,
  });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_ACCOUNT) {
      response.status(400).json({ message: NO_SUCH_ACCOUNT.description });

      return;
    }

    if (result.data.id === NO_SUCH_CATEGORY) {
      response.status(400).json({ message: NO_SUCH_CATEGORY.description });

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
