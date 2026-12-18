import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";

const { readTagValues } = tags;

export const getTagValues = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const tagValues = await readTagValues({ userID });

  response.json(tagValues);
};
