import type { readTagKeyParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readTagKey = async ({ tagKeyID, userID }: readTagKeyParameter) => {
  const tagKey = await db.tagKey.findFirst({
    where: {
      tagKeyID,
      userID,
    },
  });

  return tagKey;
};
