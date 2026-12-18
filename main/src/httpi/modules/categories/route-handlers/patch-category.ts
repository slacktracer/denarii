import type { Request, Response } from "express";

import {
  categories,
  CustomError,
  NO_SUCH_GROUP,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import type { UpdateCategoryBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { updateCategory } = categories;

export const patchCategory = async (
  request: Request<{ categoryID: string }, unknown, UpdateCategoryBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { categoryID } = request.params;

  const { groupID, name } = request.body;

  const data = { groupID, name };

  const result = await tryCatch(updateCategory, {
    categoryID,
    data: filterOutUndefinedEntries({ object: data }),
    userID,
  });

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
