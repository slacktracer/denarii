import { tags } from "../../../persistence/persistence.js";
import type { updateTagKeyParameter } from "../../../types.js";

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
