import type { deleteAccountParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const deleteAccount = async ({
  accountID,
  userID,
}: deleteAccountParameter) => {
  const result = await db.account.update({
    data: {
      deleted: true,
    },
    where: { accountID, userID },
  });

  return { deletedAccount: result };
};
