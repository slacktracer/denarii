import { tags } from "../../../persistence/persistence.js";
import type { readTagKeysParameter } from "../../../types.js";

export const readTagKeys = ({ userID }: readTagKeysParameter) =>
  tags.readTagKeys({ userID });
