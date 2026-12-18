import type { updateTagValueParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const updateTagValue = async ({
  tagValueID,
  data,
  userID,
}: updateTagValueParameter) => {
  const { ...update } = data;

  const updatedTagValue = await db.tagValue.update({
    data: { ...update },
    where: { tagValueID, userID },
  });

  return updatedTagValue;
};
