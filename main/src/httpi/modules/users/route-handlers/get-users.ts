import type { Request, Response } from "express";

import { users } from "../../../../domain/domain.ts";

const { readUsers } = users;

export const getUsers = async (_request: Request, response: Response) => {
  const users = await readUsers();

  response.json(users);
};
