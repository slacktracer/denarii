import type { readTagKeysParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readTagKeys = async ({ userID }: readTagKeysParameter) => {
  const tagKeys = await db.tagKey.findMany({ where: { userID } });

  return tagKeys;
};
