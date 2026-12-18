import { tags } from "../../../persistence/persistence.ts";
import type { UpdateTagValueInput } from "../../../types.ts";

export const updateTagValue = ({
  tagValueID,
  data,
  userID,
}: UpdateTagValueInput) =>
  tags.updateTagValue({
    tagValueID,
    data,
    userID,
  });
