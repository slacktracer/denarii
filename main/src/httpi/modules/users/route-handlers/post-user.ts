import type { Request, Response } from "express";

import { users } from "../../../../domain/domain.ts";
import type { CreateUserBody } from "../../../../types.ts";

const { createUser } = users;

export const postUser = async (
  request: Request<Record<string, string>, unknown, CreateUserBody>,
  response: Response,
) => {
  const { email, password, username } = request.body;

  const data = { email, password, username };

  const createdUser = await createUser({ data });

  response.json(createdUser);
};
