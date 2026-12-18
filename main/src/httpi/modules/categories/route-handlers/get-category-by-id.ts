import type { Request, Response } from "express";

import { categories } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readCategory } = categories;

export const getCategoryByID = async (
  request: Request<{ categoryID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { categoryID } = request.params;

  const category = await readCategory({ categoryID, userID });

  response.json(category);
};
