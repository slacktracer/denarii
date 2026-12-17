import type { deleteTagValueParameter } from "../../../types.js";
import { db } from "../../connect.js";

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
