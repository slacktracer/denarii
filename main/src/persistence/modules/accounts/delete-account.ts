import type { DeleteAccountInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteAccount = async ({
  accountID,
  userID,
}: DeleteAccountInput) => {
  const result = await db.account.update({
    data: {
      deleted: true,
    },
    where: { accountID, userID },
  });

  return { deletedAccount: result };
};
