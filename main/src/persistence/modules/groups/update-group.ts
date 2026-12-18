import type { updateGroupParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const updateGroup = async ({
  groupID,
  data,
  userID,
}: updateGroupParameter) => {
  const { ...update } = data;

  const updatedGroup = await db.group.update({
    data: { ...update },
    where: {
      groupID,
      userID,
    },
  });

  return updatedGroup;
};
