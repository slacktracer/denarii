import type { ReadCategoryInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readCategory = async ({
  categoryID,
  userID,
}: ReadCategoryInput) => {
  const category = await db.category.findFirst({
    where: {
      categoryID,
      userID,
    },
  });

  return category;
};
