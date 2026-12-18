import type { DeleteGroupInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteGroup = async ({ groupID, userID }: DeleteGroupInput) => {
  const result = await db.group.update({
    data: { deleted: true },
    where: {
      groupID,
      userID,
    },
  });

  return { deletedGroup: result };
};
