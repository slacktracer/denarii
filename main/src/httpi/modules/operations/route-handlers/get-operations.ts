import type { Request, Response } from "express";

import { operations } from "../../../../domain/domain.ts";

const { readOperations } = operations;

export const getOperations = async (request: Request, response: Response) => {
  const { from, to } = request.query;

  const { userID } = request.session.user;

  const operations = await readOperations({
    from,
    to,
    userID,
  });

  response.json(operations);
};
