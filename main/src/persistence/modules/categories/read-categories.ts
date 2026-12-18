import type { ReadCategoriesInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const readCategories = async ({ userID }: ReadCategoriesInput) => {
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
