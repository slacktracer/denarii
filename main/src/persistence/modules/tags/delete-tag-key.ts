import type { deleteTagKeyParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const deleteTagKey = async ({
  tagKeyID,
  userID,
}: deleteTagKeyParameter) => {
  const result = await db.tagKey.update({
    data: { deleted: true },
    where: {
      tagKeyID,
      userID,
    },
  });

  return { deletedTagKey: result };
};
