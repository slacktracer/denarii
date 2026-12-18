import { categories } from "../../../persistence/persistence.ts";
import type { CreateCategoryInput } from "../../../types.ts";
import { validateCategoryRelatedEntities } from "./validate-category-related-entities.ts";

export const createCategory = async ({ data, userID }: CreateCategoryInput) => {
  const { groupID } = data;

  await validateCategoryRelatedEntities({ groupID, userID });

  return categories.createCategory({
    data,
    userID,
  });
};
