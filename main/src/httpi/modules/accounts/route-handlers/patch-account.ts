import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.ts";
import type { UpdateAccountBody } from "../../../../types.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { updateAccount } = accounts;

export const patchAccount = async (
  request: Request<{ accountID: string }, unknown, UpdateAccountBody>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { accountID } = request.params;

  const { initialAmount, name } = request.body;

  const data = { initialAmount, name };

  const updatedAccount = await updateAccount({
    accountID,
    data: filterOutUndefinedEntries({ object: data }),
    userID,
  });

  response.json(updatedAccount);
};
