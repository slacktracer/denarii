import type { readTagValueParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagValue = async ({
  tagValueID,
  userID,
}: readTagValueParameter) => {
  const tagValue = await db.tagValue.findFirst({
    where: {
      tagValueID,
      userID,
    },
  });

  return tagValue;
};
