import type { deleteCategoryParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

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
