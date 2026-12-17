import type { readCategoryParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readCategory = async ({
  categoryID,
  userID,
}: readCategoryParameter) => {
  const category = await db.category.findFirst({
    where: {
      categoryID,
      userID,
    },
  });

  return category;
};
