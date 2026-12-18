import type { readAccountParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readAccount = async ({
  accountID,
  userID,
}: readAccountParameter) => {
  const account = await db.account.findFirst({
    where: {
      accountID,
      userID,
    },
  });

  return account;
};
