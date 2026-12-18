import { groups } from "../../../persistence/persistence.ts";
import type { UpdateGroupInput } from "../../../types.ts";

export const updateGroup = ({ groupID, data, userID }: UpdateGroupInput) =>
  groups.updateGroup({
    groupID,
    data,
    userID,
  });
