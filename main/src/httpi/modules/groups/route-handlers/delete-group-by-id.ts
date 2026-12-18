import type { Request, Response } from "express";

import {
  CustomError,
  groups,
  NO_SUCH_GROUP,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { deleteGroup } = groups;

export const deleteGroupByID = async (
  request: Request<{ groupID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { groupID } = request.params;

  const result = await tryCatch(deleteGroup, {
    groupID,
    userID,
  });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_GROUP) {
      response.status(404).send({ message: NO_SUCH_GROUP.description });

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
