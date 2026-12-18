import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.ts";
import type { CreateAccountBody } from "../../../../types.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { createAccount } = accounts;

export const postAccount = async (
  request: Request<Record<string, string>, unknown, CreateAccountBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { initialAmount, name } = request.body;

  const data = { initialAmount, name };

  const createdAccount = await createAccount({ data, userID });

  response.json(createdAccount);
};
