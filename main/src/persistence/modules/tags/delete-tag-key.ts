import type { deleteTagKeyParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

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
