import { tags } from "../../../persistence/persistence.ts";
import type { ReadTagKeyInput } from "../../../types.ts";

export const readTagKey = ({ tagKeyID, userID }: ReadTagKeyInput) =>
  tags.readTagKey({ tagKeyID, userID });
