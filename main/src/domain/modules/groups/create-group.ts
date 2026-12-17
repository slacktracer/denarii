import { groups } from "../../../persistence/persistence.js";
import type { createGroupParameter } from "../../../types.js";

export const createGroup = ({ data, userID }: createGroupParameter) =>
  groups.createGroup({
    data,
    userID,
  });
