import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readTagKey } = tags;

export const getTagKeyByID = async (
  request: Request<{ tagKeyID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { tagKeyID } = request.params;

  const tagKey = await readTagKey({ tagKeyID, userID });

  response.json(tagKey);
};
