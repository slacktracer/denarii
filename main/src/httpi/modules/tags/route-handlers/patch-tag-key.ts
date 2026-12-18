import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import type { UpdateTagKeyBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { updateTagKey } = tags;

export const patchTagKey = async (
  request: Request<{ tagKeyID: string }, unknown, UpdateTagKeyBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { tagKeyID } = request.params;

  const { name } = request.body;

  const data = { name };

  const updatedTagKey = await updateTagKey({
    tagKeyID,
    data: filterOutUndefinedEntries({ object: data }),
    userID,
  });

  response.json(updatedTagKey);
};
