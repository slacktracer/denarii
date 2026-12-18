import { tags } from "../../../persistence/persistence.ts";
import type { createTagKeyParameter } from "../../../types.ts";

export const createTagKey = ({ data, userID }: createTagKeyParameter) =>
  tags.createTagKey({
    data,
    userID,
  });
