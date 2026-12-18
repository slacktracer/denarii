import type { readUserParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readUser = async ({ userID }: readUserParameter) => {
  const user = await db.user.findFirst({
    where: {
      userID,
    },
  });

  return user;
};
