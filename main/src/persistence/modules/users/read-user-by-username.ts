import type { readUserByUsernameParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readUserByUsername = async ({
  username,
}: readUserByUsernameParameter) => {
  const user = await db.user.findUnique({ where: { username } });

  return user;
};
