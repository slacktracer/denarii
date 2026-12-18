import type { deleteUserParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteUser = async ({ userID }: deleteUserParameter) => {
  const result = await db.user.update({
    data: { deleted: true },
    where: { userID },
  });

  return { deletedUser: result };
};
