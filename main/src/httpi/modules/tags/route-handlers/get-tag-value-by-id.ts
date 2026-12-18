import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readTagValue } = tags;

export const getTagValueByID = async (
  request: Request<{ tagValueID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { tagValueID } = request.params;

  const tagValue = await readTagValue({ tagValueID, userID });

  response.json(tagValue);
};
