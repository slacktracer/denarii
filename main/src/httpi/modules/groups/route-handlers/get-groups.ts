import type { Request, Response } from "express";

import { groups } from "../../../../domain/domain.ts";

const { readGroups } = groups;

export const getGroups = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const groups = await readGroups({ userID });

  response.json(groups);
};
