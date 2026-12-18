import { tags } from "../../../persistence/persistence.ts";
import type { readTagKeyParameter } from "../../../types.ts";

export const readTagKey = ({ tagKeyID, userID }: readTagKeyParameter) =>
  tags.readTagKey({ tagKeyID, userID });
