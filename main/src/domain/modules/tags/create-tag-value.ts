import { tags } from "../../../persistence/persistence.ts";
import type { CreateTagValueInput } from "../../../types.ts";

export const createTagValue = ({ data, userID }: CreateTagValueInput) =>
  tags.createTagValue({
    data,
    userID,
  });
