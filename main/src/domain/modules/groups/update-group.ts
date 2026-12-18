import { groups } from "../../../persistence/persistence.ts";
import type { updateGroupParameter } from "../../../types.ts";

export const updateGroup = ({ groupID, data, userID }: updateGroupParameter) =>
  groups.updateGroup({
    groupID,
    data,
    userID,
  });
