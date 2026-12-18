import type { DeleteTagValueInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteTagValue = async ({
  tagValueID,
  userID,
}: DeleteTagValueInput) => {
  const result = await db.tagValue.update({
    data: { deleted: true },
    where: {
      tagValueID,
      userID,
    },
  });

  return { deletedTagValue: result };
};
