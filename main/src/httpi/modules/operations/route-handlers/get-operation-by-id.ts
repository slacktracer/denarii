import type { Request, Response } from "express";

import { operations } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readOperation } = operations;

export const getOperationByID = async (
  request: Request<{ operationID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { operationID } = request.params;

  const operation = await readOperation({ operationID, userID });

  response.json(operation);
};
