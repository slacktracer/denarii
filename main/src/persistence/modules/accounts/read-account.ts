import type { readAccountParameter } from "../../../types.js";
import { db } from "../../connect.js";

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
