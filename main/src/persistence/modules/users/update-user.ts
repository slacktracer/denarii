import bcrypt from "bcrypt";

import type { UpdateUserInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const updateUser = async ({ data }: UpdateUserInput) => {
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
