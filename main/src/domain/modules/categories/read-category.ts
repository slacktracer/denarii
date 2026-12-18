import { categories } from "../../../persistence/persistence.ts";
import type { readCategoryParameter } from "../../../types.ts";

export const readCategory = ({ categoryID, userID }: readCategoryParameter) =>
  categories.readCategory({ categoryID, userID });
