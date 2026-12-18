import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readTagKeys } = tags;

export const getTagKeys = async (request: Request, response: Response) => {
  const { userID } = getSessionUser({ request });

  const tagKeys = await readTagKeys({ userID });

  response.json(tagKeys);
};
