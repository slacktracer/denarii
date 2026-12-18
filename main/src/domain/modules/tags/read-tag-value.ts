import { tags } from "../../../persistence/persistence.ts";
import type { readTagValueParameter } from "../../../types.ts";

export const readTagValue = ({ tagValueID, userID }: readTagValueParameter) =>
  tags.readTagValue({ tagValueID, userID });
