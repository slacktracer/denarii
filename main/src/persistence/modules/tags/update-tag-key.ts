import type { updateTagKeyParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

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
