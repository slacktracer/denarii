import type { updateTagKeyParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const updateTagKey = async ({
  tagKeyID,
  data,
  userID,
}: updateTagKeyParameter) => {
  const { ...update } = data;

  const updatedTagKey = await db.tagKey.update({
    data: { ...update },
    where: {
      tagKeyID,
      userID,
    },
  });

  return updatedTagKey;
};
