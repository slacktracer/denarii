import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.ts";

const { readAccounts } = accounts;

export const getAccounts = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const accounts = await readAccounts({ userID });

  response.json(accounts);
};
