import type { ReadTagValueInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagValue = async ({
  tagValueID,
  userID,
}: ReadTagValueInput) => {
  const tagValue = await db.tagValue.findFirst({
    where: {
      tagValueID,
      userID,
    },
  });

  return tagValue;
};
