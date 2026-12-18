import type { DeleteTagKeyInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteTagKey = async ({ tagKeyID, userID }: DeleteTagKeyInput) => {
  const result = await db.tagKey.update({
    data: { deleted: true },
    where: {
      tagKeyID,
      userID,
    },
  });

  return { deletedTagKey: result };
};
