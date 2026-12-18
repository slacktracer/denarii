import type { readGroupParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readGroup = async ({ groupID, userID }: readGroupParameter) => {
  const group = await db.group.findFirst({
    where: {
      groupID,
      userID,
    },
  });

  return group;
};
