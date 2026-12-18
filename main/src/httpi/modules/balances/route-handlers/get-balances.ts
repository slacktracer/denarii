import type { Request, Response } from "express";

import { balances } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { calculateBalances } = balances;

export const getBalances = async (request: Request, response: Response) => {
  const { userID } = getSessionUser({ request });

  const balances = await calculateBalances({ userID });

  response.json(balances);
};
