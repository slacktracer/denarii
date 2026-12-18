import { groups } from "../../../persistence/persistence.ts";
import type { createGroupParameter } from "../../../types.ts";

export const createGroup = ({ data, userID }: createGroupParameter) =>
  groups.createGroup({
    data,
    userID,
  });
