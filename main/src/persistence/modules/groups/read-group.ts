import type { readGroupParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readGroup = async ({ groupID, userID }: readGroupParameter) => {
  const group = await db.group.findFirst({
    where: {
      groupID,
      userID,
    },
  });

  return group;
};
