import { tags } from "../../../persistence/persistence.js";
import type { readTagValuesParameter } from "../../../types.js";

export const readTagValues = ({ userID }: readTagValuesParameter) =>
  tags.readTagValues({ userID });
