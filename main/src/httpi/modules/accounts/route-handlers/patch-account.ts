import type { Request, Response } from "express";

import { accounts } from "../../../../domain/domain.ts";
import { filterOutUndefinedEntries } from "../../../functions/filter-out-undefined-entries.ts";

const { updateAccount } = accounts;

export const patchAccount = async (
  request: Request<{ accountID: string }>,
  response: Response,
) => {
  const { userID } = request.session.user;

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
