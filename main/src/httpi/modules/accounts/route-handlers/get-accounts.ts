import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readAccounts } = accounts;

export const getAccounts = async (request: Request, response: Response) => {
  const { userID } = getSessionUser({ request });

  const accounts = await readAccounts({ userID });

  response.json(accounts);
};
