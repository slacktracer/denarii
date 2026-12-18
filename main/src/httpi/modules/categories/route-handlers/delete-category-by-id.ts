import type { Request, Response } from "express";

import {
  categories,
  CustomError,
  NO_SUCH_CATEGORY,
  tryCatch,
  UNKNOWN_ERROR,
} from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";
import { print } from "../../../objects/print.ts";

const { deleteCategory } = categories;

export const deleteCategoryByID = async (
  request: Request<{ categoryID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { categoryID } = request.params;

  const result = await tryCatch(deleteCategory, {
    categoryID,
    userID,
  });

  if (result instanceof Error === false) {
    response.json(result);

    return;
  }

  if (result instanceof CustomError) {
    if (result.data.id === NO_SUCH_CATEGORY) {
      response.status(404).send({ message: NO_SUCH_CATEGORY.description });

      return;
    }
  }

  print.warn(UNKNOWN_ERROR);
  print.error(result);

  response.status(500).end();
};
