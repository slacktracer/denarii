import type { Request, Response } from "express";

import { operations } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readOperations } = operations;

export const getOperations = async (request: Request, response: Response) => {
  const { from, to } = request.query;

  const { userID } = getSessionUser({ request });

  const operations = await readOperations({
    from: typeof from === "string" ? from : undefined,
    to: typeof to === "string" ? to : undefined,
    userID,
  });

  response.json(operations);
};
