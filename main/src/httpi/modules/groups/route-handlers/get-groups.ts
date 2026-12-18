import type { Request, Response } from "express";

import { groups } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readGroups } = groups;

export const getGroups = async (request: Request, response: Response) => {
  const { userID } = getSessionUser({ request });

  const groups = await readGroups({ userID });

  response.json(groups);
};
