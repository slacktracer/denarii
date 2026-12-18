import { tags } from "../../../persistence/persistence.ts";
import type { ReadTagValuesInput } from "../../../types.ts";

export const readTagValues = ({ userID }: ReadTagValuesInput) =>
  tags.readTagValues({ userID });
