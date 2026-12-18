import { groups } from "../../../persistence/persistence.ts";
import type { CreateGroupInput } from "../../../types.ts";

export const createGroup = ({ data, userID }: CreateGroupInput) =>
  groups.createGroup({
    data,
    userID,
  });
