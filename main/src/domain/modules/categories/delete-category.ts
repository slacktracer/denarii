import { categories } from "../../../persistence/persistence.ts";
import type { deleteCategoryParameter } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_CATEGORY } from "../../data/errors.ts";

export const deleteCategory = async ({
  categoryID,
  userID,
}: deleteCategoryParameter) => {
  const category = await categories.readCategory({ categoryID, userID });

  if (category === null) {
    throw new CustomError({ id: NO_SUCH_CATEGORY });
  }

  const { deletedCategory } = await categories.deleteCategory({
    categoryID,
    userID,
  });

  return { deletedCategory };
};
