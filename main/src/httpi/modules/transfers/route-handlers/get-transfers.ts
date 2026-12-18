import type { Request, Response } from "express";

import { transfers } from "../../../../domain/domain.ts";

const { readTransfers } = transfers;

export const getTransfers = async (request: Request, response: Response) => {
  const { from, to } = request.query;

  const { userID } = request.session.user;

  const transfers = await readTransfers({ from, to, userID });

  response.json(transfers);
};
