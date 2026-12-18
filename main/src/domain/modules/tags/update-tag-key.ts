import { tags } from "../../../persistence/persistence.ts";
import type { UpdateTagKeyInput } from "../../../types.ts";

export const updateTagKey = ({ tagKeyID, data, userID }: UpdateTagKeyInput) =>
  tags.updateTagKey({
    tagKeyID,
    data,
    userID,
  });
