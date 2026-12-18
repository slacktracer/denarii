import type { Request, Response } from "express";

import { transfers } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readTransfers } = transfers;

export const getTransfers = async (request: Request, response: Response) => {
  const { from, to } = request.query;

  const { userID } = getSessionUser({ request });

  const transfers = await readTransfers({
    from: typeof from === "string" ? from : undefined,
    to: typeof to === "string" ? to : undefined,
    userID,
  });

  response.json(transfers);
};
