import type { Request, Response } from "express";

import { categories } from "../../../../domain/domain.ts";

const { readCategory } = categories;

export const getCategoryByID = async (
  request: Request<{ categoryID: string }>,
  response: Response,
) => {
  const { userID } = request.session.user;

  const { categoryID } = request.params;

  const category = await readCategory({ categoryID, userID });

  response.json(category);
};
