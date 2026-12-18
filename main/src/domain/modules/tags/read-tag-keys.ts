import { tags } from "../../../persistence/persistence.ts";
import type { ReadTagKeysInput } from "../../../types.ts";

export const readTagKeys = ({ userID }: ReadTagKeysInput) =>
  tags.readTagKeys({ userID });
