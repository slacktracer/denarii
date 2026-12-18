import { tags } from "../../../persistence/persistence.ts";
import type { createTagValueParameter } from "../../../types.ts";

export const createTagValue = ({ data, userID }: createTagValueParameter) =>
  tags.createTagValue({
    data,
    userID,
  });
