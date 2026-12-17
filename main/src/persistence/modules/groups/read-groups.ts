import type { readGroupsParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readGroups = async ({ userID }: readGroupsParameter) => {
  const groups = await db.group.findMany({ where: { userID } });

  return groups;
};
