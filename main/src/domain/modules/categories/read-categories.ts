import { categories } from "../../../persistence/persistence.js";
import type { readCategoriesParameter } from "../../../types.js";

export const readCategories = ({ userID }: readCategoriesParameter) =>
  categories.readCategories({ userID });
