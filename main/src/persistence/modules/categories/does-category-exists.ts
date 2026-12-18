import type { doesCategoryExistsParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const doesCategoryExists = ({
  categoryID,
  userID,
}: doesCategoryExistsParameter) => db.category.exists({ categoryID, userID });
