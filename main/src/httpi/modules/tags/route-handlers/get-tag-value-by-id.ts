import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";

const { readTagValue } = tags;

export const getTagValueByID = async (
  request: Request<{ tagValueID: string }>,
  response: Response,
) => {
  const { userID } = request.session.user;

  const { tagValueID } = request.params;

  const tagValue = await readTagValue({ tagValueID, userID });

  response.json(tagValue);
};
