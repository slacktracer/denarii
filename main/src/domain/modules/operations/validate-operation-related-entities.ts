import { accounts, categories } from "../../../persistence/persistence.ts";
import type { ValidateOperationRelatedEntitiesInput } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_ACCOUNT, NO_SUCH_CATEGORY } from "../../data/errors.ts";

export const validateOperationRelatedEntities = async ({
  accountID,
  categoryID,
  userID,
}: ValidateOperationRelatedEntitiesInput) => {
  if (accountID) {
    const accountExists = await accounts.doesAccountExists({
      accountID,
      userID,
    });

    if (accountExists === false) {
      throw new CustomError({ id: NO_SUCH_ACCOUNT });
    }
  }

  if (categoryID) {
    const categoryExists = await categories.doesCategoryExists({
      categoryID,
      userID,
    });

    if (categoryExists === false) {
      throw new CustomError({ id: NO_SUCH_CATEGORY });
    }
  }
};
