import type { Request, Response } from "express";

import { categories } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readCategories } = categories;

export const getCategories = async (request: Request, response: Response) => {
  const { userID } = getSessionUser({ request });

  const categories = await readCategories({ userID });

  response.json(categories);
};
