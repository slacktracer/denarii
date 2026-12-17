import { categories } from "../../../persistence/persistence.js";
import type { readCategoryParameter } from "../../../types.js";

export const readCategory = ({ categoryID, userID }: readCategoryParameter) =>
  categories.readCategory({ categoryID, userID });
