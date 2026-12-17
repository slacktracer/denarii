import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.js";

const { createAccount } = accounts;

export const postAccount = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const { initialAmount, name } = request.body;

  const data = { initialAmount, name };

  const createdAccount = await createAccount({ data, userID });

  response.json(createdAccount);
};
