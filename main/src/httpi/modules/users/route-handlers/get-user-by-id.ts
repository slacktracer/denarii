import type { Request, Response } from "express";

import { users } from "../../../../domain/domain.ts";

const { readUser } = users;

export const getUserByID = async (
  request: Request<{ userID: string }>,
  response: Response,
) => {
  const { userID } = request.params;

  const user = await readUser({ userID });

  response.json(user);
};
