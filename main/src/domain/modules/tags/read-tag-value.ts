import { tags } from "../../../persistence/persistence.js";
import type { readTagValueParameter } from "../../../types.js";

export const readTagValue = ({ tagValueID, userID }: readTagValueParameter) =>
  tags.readTagValue({ tagValueID, userID });
