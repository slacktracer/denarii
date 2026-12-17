import { tags } from "../../../persistence/persistence.js";
import type { deleteTagValueParameter } from "../../../types.js";
import { CustomError } from "../../custom-error.js";
import { NO_SUCH_TAG_VALUE } from "../../data/errors.js";

export const deleteTagValue = async ({
  tagValueID,
  userID,
}: deleteTagValueParameter) => {
  const tagValue = await tags.readTagValue({ tagValueID, userID });

  const noSuchTagValue = tagValue ?? true;

  if (noSuchTagValue === true) {
    throw new CustomError({ id: NO_SUCH_TAG_VALUE });
  }

  if (tagValue) {
    const { deletedTagValue } = await tags.deleteTagValue({
      tagValueID,
      userID,
    });

    return { deletedTagValue };
  }
};
