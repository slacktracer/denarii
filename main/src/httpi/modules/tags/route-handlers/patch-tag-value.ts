import type { Request, Response } from "express";

import { tags } from "../../../../domain/domain.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";

const { updateTagValue } = tags;

export const patchTagValue = async (
  request: Request<{ tagValueID: string }>,
  response: Response,
) => {
  const { userID } = request.session.user;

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
