import type { doesCategoryExistsParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const doesCategoryExists = ({
  categoryID,
  userID,
}: doesCategoryExistsParameter) => db.category.exists({ categoryID, userID });
