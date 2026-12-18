import type { UpdateCategoryInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const updateCategory = async ({
  categoryID,
  data,
  userID,
}: UpdateCategoryInput) => {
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
