import type { ReadTagValuesInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagValues = async ({ userID }: ReadTagValuesInput) => {
  const tagValues = await db.tagValue.findMany({ where: { userID } });

  return tagValues;
};
