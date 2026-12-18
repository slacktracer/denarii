import type { readGroupsParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readGroups = async ({ userID }: readGroupsParameter) => {
  const groups = await db.group.findMany({ where: { userID } });

  return groups;
};
