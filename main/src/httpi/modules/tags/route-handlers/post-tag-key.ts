import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import type { CreateTagKeyBody } from "../../../../types.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { createTagKey } = tags;

export const postTagKey = async (
  request: Request<Record<string, string>, unknown, CreateTagKeyBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { name } = request.body;

  const data = { name };

  const createdTagKey = await createTagKey({ data, userID });

  response.json(createdTagKey);
};
