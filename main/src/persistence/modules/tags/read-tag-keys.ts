import type { readTagKeysParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagKeys = async ({ userID }: readTagKeysParameter) => {
  const tagKeys = await db.tagKey.findMany({ where: { userID } });

  return tagKeys;
};
