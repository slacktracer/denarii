import { categories } from "../../../persistence/persistence.ts";
import type { UpdateCategoryInput } from "../../../types.ts";
import { validateCategoryRelatedEntities } from "./validate-category-related-entities.ts";

export const updateCategory = async ({
  categoryID,
  data,
  userID,
}: UpdateCategoryInput) => {
  const { groupID } = data;

  await validateCategoryRelatedEntities({ groupID, userID });

  return categories.updateCategory({
    categoryID,
    data,
    userID,
  });
};
