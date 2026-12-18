import type { Request, Response } from "express";

import { groups } from "../../../../domain/domain.ts";
import type { CreateGroupBody } from "../../../../types.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { createGroup } = groups;

export const postGroup = async (
  request: Request<Record<string, string>, unknown, CreateGroupBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { name } = request.body;

  const data = { name };

  const createdGroup = await createGroup({ data, userID });

  response.json(createdGroup);
};
