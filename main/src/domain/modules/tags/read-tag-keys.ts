import { tags } from "../../../persistence/persistence.ts";
import type { readTagKeysParameter } from "../../../types.ts";

export const readTagKeys = ({ userID }: readTagKeysParameter) =>
  tags.readTagKeys({ userID });
