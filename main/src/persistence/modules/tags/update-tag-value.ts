import type { UpdateTagValueInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const updateTagValue = async ({
  tagValueID,
  data,
  userID,
}: UpdateTagValueInput) => {
  const { ...update } = data;

  const updatedTagValue = await db.tagValue.update({
    data: { ...update },
    where: { tagValueID, userID },
  });

  return updatedTagValue;
};
