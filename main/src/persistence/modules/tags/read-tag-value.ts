import type { readTagValueParameter } from "../../../types.js";
import { db } from "../../connect.js";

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
