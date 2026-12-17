import type { deleteCategoryParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const deleteCategory = async ({
  categoryID,
  userID,
}: deleteCategoryParameter) => {
  const result = await db.category.update({
    data: { deleted: true },
    where: {
      categoryID,
      userID,
    },
  });

  return { deletedCategory: result };
};
