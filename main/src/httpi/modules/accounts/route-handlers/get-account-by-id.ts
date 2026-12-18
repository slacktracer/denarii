import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readAccount } = accounts;

export const getAccountByID = async (
  request: Request<{ accountID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { accountID } = request.params;

  const account = await readAccount({ accountID, userID });

  response.json(account);
};
