import type { deleteUserParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const deleteUser = async ({ userID }: deleteUserParameter) => {
  const result = await db.user.update({
    data: { deleted: true },
    where: { userID },
  });

  return { deletedUser: result };
};
