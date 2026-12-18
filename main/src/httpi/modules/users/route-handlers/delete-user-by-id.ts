import type { Request, Response } from "express";

import {
  CustomError,
  NO_SUCH_USER,
  tryCatch,
  UNKNOWN_ERROR,
  users,
} from "../../../../domain/domain.ts";
import { print } from "../../../objects/print.ts";

const { deleteUser } = users;

export const deleteUserByID = async (
  request: Request<{ userID: string }>,
  response: Response,
) => {
  const { userID } = request.params;

  const result = await tryCatch(deleteUser, {
    userID,
  });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_USER) {
      response.status(404).end();

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
