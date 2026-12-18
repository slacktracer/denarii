import type { DeleteUserInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteUser = async ({ userID }: DeleteUserInput) => {
  const result = await db.user.update({
    data: { deleted: true },
    where: { userID },
  });

  return { deletedUser: result };
};
