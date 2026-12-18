import { tags } from "../../../persistence/persistence.ts";
import type { CreateTagKeyInput } from "../../../types.ts";

export const createTagKey = ({ data, userID }: CreateTagKeyInput) =>
  tags.createTagKey({
    data,
    userID,
  });
