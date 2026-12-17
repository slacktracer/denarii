import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.js";

const { readAccount } = accounts;

export const getAccountByID = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const { accountID } = request.params;

  const account = await readAccount({ accountID, userID });

  response.json(account);
};
