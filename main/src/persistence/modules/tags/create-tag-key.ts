import { randomUUID } from "crypto";

import type { CreateTagKeyInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const createTagKey = async ({ data, userID }: CreateTagKeyInput) => {
  const { name } = data;

  const createdTagKey = db.tagKey.create({
    data: {
      createdAt: new Date(),
      name,
      tagKeyID: randomUUID(),
      userID,
    },
  });

  return createdTagKey;
};
