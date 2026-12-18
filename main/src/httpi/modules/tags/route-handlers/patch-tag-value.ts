import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import type { UpdateTagValueBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { updateTagValue } = tags;

export const patchTagValue = async (
  request: Request<{ tagValueID: string }, unknown, UpdateTagValueBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { tagValueID } = request.params;

  const { name } = request.body;

  const data = { name };

  const updatedTagValue = await updateTagValue({
    tagValueID,
    data: filterOutUndefinedEntries({ object: data }),
    userID,
  });

  response.json(updatedTagValue);
};
