import type { readTagKeyParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagKey = async ({ tagKeyID, userID }: readTagKeyParameter) => {
  const tagKey = await db.tagKey.findFirst({
    where: {
      tagKeyID,
      userID,
    },
  });

  return tagKey;
};
