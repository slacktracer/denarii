import type { readTagValuesParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readTagValues = async ({ userID }: readTagValuesParameter) => {
  const tagValues = await db.tagValue.findMany({ where: { userID } });

  return tagValues;
};
