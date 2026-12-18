import type { Request, Response } from "express";

import {
  categories,
  CustomError,
  NO_SUCH_GROUP,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import type { CreateCategoryBody } from "../../../../types.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { createCategory } = categories;

export const postCategory = async (
  request: Request<Record<string, string>, unknown, CreateCategoryBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { groupID, name } = request.body;

  const data = { groupID, name };

  const result = await tryCatch(createCategory, { data, userID });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_GROUP) {
      response.status(400).json({ message: NO_SUCH_GROUP.description });

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
