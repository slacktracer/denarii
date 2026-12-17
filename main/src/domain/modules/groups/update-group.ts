import { groups } from "../../../persistence/persistence.js";
import type { updateGroupParameter } from "../../../types.js";

export const updateGroup = ({ groupID, data, userID }: updateGroupParameter) =>
  groups.updateGroup({
    groupID,
    data,
    userID,
  });
