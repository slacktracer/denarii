import type { Request, Response } from "express";

import { balances } from "../../../../domain/domain.ts";

const { calculateBalances } = balances;

export const getBalances = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const balances = await calculateBalances({ userID });

  response.json(balances);
};
