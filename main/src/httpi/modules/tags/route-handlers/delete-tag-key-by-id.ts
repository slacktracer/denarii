import type { Request, Response } from "express";

import {
  CustomError,
  NO_SUCH_TAG_KEY,
  tags,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { deleteTagKey } = tags;

export const deleteTagKeyByID = async (
  request: Request<{ tagKeyID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { tagKeyID } = request.params;

  const result = await tryCatch(deleteTagKey, {
    tagKeyID,
    userID,
  });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_TAG_KEY) {
      response.status(404).send({ message: NO_SUCH_TAG_KEY.description });

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
