import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.js";

const { createTagKey } = tags;

export const postTagKey = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const { name } = request.body;

  const data = { name };

  const createdTagKey = await createTagKey({ data, userID });

  response.json(createdTagKey);
};
