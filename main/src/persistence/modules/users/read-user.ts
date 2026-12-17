import type { readUserParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readUser = async ({ userID }: readUserParameter) => {
  const user = await db.user.findFirst({
    where: {
      userID,
    },
  });

  return user;
};
