import type { updateCategoryParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const updateCategory = async ({
  categoryID,
  data,
  userID,
}: updateCategoryParameter) => {
  const { ...update } = data;

  const updatedCategory = await db.category.update({
    data: { ...update },
    where: {
      categoryID,
      userID,
    },
  });

  return updatedCategory;
};
