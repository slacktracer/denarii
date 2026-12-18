import type { ReadUserByUsernameInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readUserByUsername = async ({
  username,
}: ReadUserByUsernameInput) => {
  const user = await db.user.findUnique({ where: { username } });

  return user;
};
