import { tags } from "../../../persistence/persistence.ts";
import type { updateTagKeyParameter } from "../../../types.ts";

export const updateTagKey = ({
  tagKeyID,
  data,
  userID,
}: updateTagKeyParameter) =>
  tags.updateTagKey({
    tagKeyID,
    data,
    userID,
  });
