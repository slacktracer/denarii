import type { Request, Response } from "express";

import { categories } from "../../../../domain/domain.js";

const { readCategories } = categories;

export const getCategories = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const categories = await readCategories({ userID });

  response.json(categories);
};
