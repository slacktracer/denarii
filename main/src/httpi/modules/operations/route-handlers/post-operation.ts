import type { Request, Response } from "express";

import {
  CustomError,
  NO_SUCH_ACCOUNT,
  NO_SUCH_CATEGORY,
  operations,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import type { CreateOperationBody } from "../../../../types.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { createOperation } = operations;

export const postOperation = async (
  request: Request<Record<string, string>, unknown, CreateOperationBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const {
    accountID,
    amount,
    amountPerUnit,
    at,
    atTimezone,
    categoryID,
    comments,
    confirmed,
    createdAtTimezone,
    operationID,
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
    createdAtTimezone,
    operationID,
    type,
    unitCount,
  };

  const result = await tryCatch(createOperation, { data, userID });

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
