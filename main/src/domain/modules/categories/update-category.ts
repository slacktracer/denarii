import { categories } from "../../../persistence/persistence.js";
import type { updateCategoryParameter } from "../../../types.js";
import { validateCategoryRelatedEntities } from "./validate-category-related-entities.js";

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
