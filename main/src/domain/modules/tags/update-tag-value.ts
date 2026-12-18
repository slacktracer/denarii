import { tags } from "../../../persistence/persistence.ts";
import type { updateTagValueParameter } from "../../../types.ts";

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
