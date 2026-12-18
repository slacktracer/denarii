import { groups } from "../../../persistence/persistence.ts";
import type { ValidateCategoryRelatedEntitiesInput } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_GROUP } from "../../data/errors.ts";

export const validateCategoryRelatedEntities = async ({
  groupID,
  userID,
}: ValidateCategoryRelatedEntitiesInput) => {
  if (groupID) {
    const groupExists = await groups.doesGroupExists({
      groupID,
      userID,
    });

    if (groupExists === false) {
      throw new CustomError({ id: NO_SUCH_GROUP });
    }
  }
};
