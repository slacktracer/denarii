import { categories } from "../../../persistence/persistence.ts";
import type { readCategoriesParameter } from "../../../types.ts";

export const readCategories = ({ userID }: readCategoriesParameter) =>
  categories.readCategories({ userID });
