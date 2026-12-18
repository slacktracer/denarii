import { randomUUID } from "crypto";

import type { CreateAccountInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const createAccount = async ({ data, userID }: CreateAccountInput) => {
  const { initialAmount, name } = data;

  const createdAccount = db.account.create({
    data: {
      accountID: randomUUID(),
      createdAt: new Date(),
      initialAmount,
      name,
      userID,
    },
  });

  return createdAccount;
};
