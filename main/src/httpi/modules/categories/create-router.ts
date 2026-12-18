import express from "express";

import { deleteCategoryByID } from "./route-handlers/delete-category-by-id.ts";
import { getCategories } from "./route-handlers/get-categories.ts";
import { getCategoryByID } from "./route-handlers/get-category-by-id.ts";
import { patchCategory } from "./route-handlers/patch-category.ts";
import { postCategory } from "./route-handlers/post-category.ts";

export const createRouter = () => {
  const categoriesRouter = express.Router();

  categoriesRouter.delete("/:categoryID", deleteCategoryByID);

  categoriesRouter.get("/", getCategories);

  categoriesRouter.get("/:categoryID", getCategoryByID);

  categoriesRouter.post("/", postCategory);

  categoriesRouter.patch("/:categoryID", patchCategory);

  return categoriesRouter;
};
