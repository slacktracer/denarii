import type { deleteGroupParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteGroup = async ({
  groupID,
  userID,
}: deleteGroupParameter) => {
  const result = await db.group.update({
    data: { deleted: true },
    where: {
      groupID,
      userID,
    },
  });

  return { deletedGroup: result };
};
