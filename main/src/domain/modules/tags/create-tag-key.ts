import { tags } from "../../../persistence/persistence.js";
import type { createTagKeyParameter } from "../../../types.js";

export const createTagKey = ({ data, userID }: createTagKeyParameter) =>
  tags.createTagKey({
    data,
    userID,
  });
