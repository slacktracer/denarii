import type { Request, Response } from "express";

import { users } from "../../../../domain/domain.ts";
import type { UpdateUserBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";

const { updateUser } = users;

export const patchUser = async (
  request: Request<{ userID: string }, unknown, UpdateUserBody>,
  response: Response,
) => {
  const { email, password, username } = request.body;

  const { userID } = request.params;

  const data = { email, password, username };

  const updatedUser = await updateUser({
    data: { ...filterOutUndefinedEntries({ object: data }), userID },
  });

  response.json(updatedUser);
};
