import { categories } from "../../../persistence/persistence.ts";
import type { updateCategoryParameter } from "../../../types.ts";
import { validateCategoryRelatedEntities } from "./validate-category-related-entities.ts";

export const updateCategory = async ({
  categoryID,
  data,
  userID,
}: updateCategoryParameter) => {
  const { groupID } = data;

  await validateCategoryRelatedEntities({ groupID, userID });

  return categories.updateCategory({
    categoryID,
    data,
    userID,
  });
};
