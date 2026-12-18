import type { UpdateAccountInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const updateAccount = async ({
  accountID,
  data,
  userID,
}: UpdateAccountInput) => {
  const { ...update } = data;

  const updatedAccount = await db.account.update({
    data: {
      ...update,
    },
    where: { accountID, userID },
  });

  return updatedAccount;
};
