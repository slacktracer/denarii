import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readTagValues } = tags;

export const getTagValues = async (request: Request, response: Response) => {
  const { userID } = getSessionUser({ request });

  const tagValues = await readTagValues({ userID });

  response.json(tagValues);
};
