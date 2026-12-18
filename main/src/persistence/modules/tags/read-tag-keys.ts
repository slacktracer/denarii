import type { ReadTagKeysInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagKeys = async ({ userID }: ReadTagKeysInput) => {
  const tagKeys = await db.tagKey.findMany({ where: { userID } });

  return tagKeys;
};
