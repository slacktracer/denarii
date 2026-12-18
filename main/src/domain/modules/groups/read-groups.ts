import { groups } from "../../../persistence/persistence.ts";
import type { readGroupsParameter } from "../../../types.ts";

export const readGroups = ({ userID }: readGroupsParameter) =>
  groups.readGroups({ userID });
