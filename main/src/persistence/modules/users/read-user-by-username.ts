import type { readUserByUsernameParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readUserByUsername = async ({
  username,
}: readUserByUsernameParameter) => {
  const user = await db.user.findUnique({ where: { username } });

  return user;
};
