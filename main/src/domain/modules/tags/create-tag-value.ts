import { tags } from "../../../persistence/persistence.js";
import type { createTagValueParameter } from "../../../types.js";

export const createTagValue = ({ data, userID }: createTagValueParameter) =>
  tags.createTagValue({
    data,
    userID,
  });
