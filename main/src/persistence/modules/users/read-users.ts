import { db } from "../../connect.ts";

export const readUsers = async () => {
  const users = await db.user.findMany();

  return users;
};
