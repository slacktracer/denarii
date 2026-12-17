import bcrypt from "bcrypt";

import type { updateUserParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const updateUser = async ({ data }: updateUserParameter) => {
  const { userID, ...update } = data;

  if (update.password !== undefined) {
    const hashedPassword = await bcrypt.hash(update.password, 10);

    update.password = hashedPassword;
  }

  const updatedUser = await db.user.update({
    data: {
      ...update,
    },
    where: { userID },
  });

  return updatedUser;
};
