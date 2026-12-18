import type { DoesCategoryExistsInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const doesCategoryExists = ({
  categoryID,
  userID,
}: DoesCategoryExistsInput) => db.category.exists({ categoryID, userID });
