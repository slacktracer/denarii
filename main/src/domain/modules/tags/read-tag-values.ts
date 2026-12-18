import { tags } from "../../../persistence/persistence.ts";
import type { readTagValuesParameter } from "../../../types.ts";

export const readTagValues = ({ userID }: readTagValuesParameter) =>
  tags.readTagValues({ userID });
