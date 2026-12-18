import type { ReadTagKeyInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagKey = async ({ tagKeyID, userID }: ReadTagKeyInput) => {
  const tagKey = await db.tagKey.findFirst({
    where: {
      tagKeyID,
      userID,
    },
  });

  return tagKey;
};
