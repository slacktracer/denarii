import type { readCategoriesParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const readCategories = async ({ userID }: readCategoriesParameter) => {
  const categories = await db.category.findMany({
    include: {
      group: {
        select: {
          groupID: true,
          name: true,
        },
      },
    },
    orderBy: { name: "asc" },
    where: { userID },
  });

  return categories;
};
