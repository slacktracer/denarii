import { tags } from "../../../persistence/persistence.js";
import type { readTagKeyParameter } from "../../../types.js";

export const readTagKey = ({ tagKeyID, userID }: readTagKeyParameter) =>
  tags.readTagKey({ tagKeyID, userID });
