import type { readTagValuesParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readTagValues = async ({ userID }: readTagValuesParameter) => {
  const tagValues = await db.tagValue.findMany({ where: { userID } });

  return tagValues;
};
