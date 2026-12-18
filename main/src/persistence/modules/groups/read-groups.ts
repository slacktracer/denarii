import type { ReadGroupsInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readGroups = async ({ userID }: ReadGroupsInput) => {
  const groups = await db.group.findMany({ where: { userID } });

  return groups;
};
