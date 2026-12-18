import type { Request, Response } from "express";

import { operations } from "../../../../domain/domain.ts";

const { readOperation } = operations;

export const getOperationByID = async (
  request: Request<{ operationID: string }>,
  response: Response,
) => {
  const { userID } = request.session.user;

  const { operationID } = request.params;

  const operation = await readOperation({ operationID, userID });

  response.json(operation);
};
