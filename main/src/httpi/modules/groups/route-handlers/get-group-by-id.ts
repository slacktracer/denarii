import type { Request, Response } from "express";

import { groups } from "../../../../domain/domain.ts";

const { readGroup } = groups;

export const getGroupByID = async (
  request: Request<{ groupID: string }>,
  response: Response,
) => {
  const { userID } = request.session.user;

  const { groupID } = request.params;

  const group = await readGroup({ groupID, userID });

  response.json(group);
};
