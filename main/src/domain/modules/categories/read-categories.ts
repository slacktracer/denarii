import { categories } from "../../../persistence/persistence.ts";
import type { ReadCategoriesInput } from "../../../types.ts";

export const readCategories = ({ userID }: ReadCategoriesInput) =>
  categories.readCategories({ userID });
