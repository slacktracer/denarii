import type { readCategoryParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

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
