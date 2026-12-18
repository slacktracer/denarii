import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import type { CreateTagValueBody } from "../../../../types.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { createTagValue } = tags;

export const postTagValue = async (
  request: Request<Record<string, string>, unknown, CreateTagValueBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { name } = request.body;

  const data = { name };

  const createdTagValue = await createTagValue({ data, userID });

  response.json(createdTagValue);
};
