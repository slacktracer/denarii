import { tags } from "../../../persistence/persistence.ts";
import type { ReadTagValueInput } from "../../../types.ts";

export const readTagValue = ({ tagValueID, userID }: ReadTagValueInput) =>
  tags.readTagValue({ tagValueID, userID });
