import { groups } from "../../../persistence/persistence.ts";
import type { ReadGroupsInput } from "../../../types.ts";

export const readGroups = ({ userID }: ReadGroupsInput) =>
  groups.readGroups({ userID });
