import type { deleteTagValueParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteTagValue = async ({
  tagValueID,
  userID,
}: deleteTagValueParameter) => {
  const result = await db.tagValue.update({
    data: { deleted: true },
    where: {
      tagValueID,
      userID,
    },
  });

  return { deletedTagValue: result };
};
