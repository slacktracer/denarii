import type { ReadUserInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readUser = async ({ userID }: ReadUserInput) => {
  const user = await db.user.findFirst({
    where: {
      userID,
    },
  });

  return user;
};
