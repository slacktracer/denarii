import type { Request, Response } from "express";

import { groups } from "../../../../domain/domain.ts";
import type { UpdateGroupBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { updateGroup } = groups;

export const patchGroup = async (
  request: Request<{ groupID: string }, unknown, UpdateGroupBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { groupID } = request.params;

  const { name } = request.body;

  const data = { name };

  const updatedGroup = await updateGroup({
    groupID,
    data: filterOutUndefinedEntries({ object: data }),
    userID,
  });

  response.json(updatedGroup);
};
