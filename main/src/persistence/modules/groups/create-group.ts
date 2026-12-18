import { randomUUID } from "crypto";

import type { createGroupParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const createGroup = async ({ data, userID }: createGroupParameter) => {
  const { name } = data;

  const createdGroup = db.group.create({
    data: {
      createdAt: new Date(),
      name,
      groupID: randomUUID(),
      userID,
    },
  });

  return createdGroup;
};
