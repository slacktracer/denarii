import { groups } from "../../../persistence/persistence.js";
import type { readGroupsParameter } from "../../../types.js";

export const readGroups = ({ userID }: readGroupsParameter) =>
  groups.readGroups({ userID });
