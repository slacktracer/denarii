import { categories } from "../../../persistence/persistence.ts";
import type { ReadCategoryInput } from "../../../types.ts";

export const readCategory = ({ categoryID, userID }: ReadCategoryInput) =>
  categories.readCategory({ categoryID, userID });
