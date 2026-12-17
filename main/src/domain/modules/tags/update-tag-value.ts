import { tags } from "../../../persistence/persistence.js";
import type { updateTagValueParameter } from "../../../types.js";

export const updateTagValue = ({
  tagValueID,
  data,
  userID,
}: updateTagValueParameter) =>
  tags.updateTagValue({
    tagValueID,
    data,
    userID,
  });
