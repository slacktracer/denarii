import { tags } from "../../../persistence/persistence.js";
import type { deleteTagValueParameter } from "../../../types.js";
import { CustomError } from "../../custom-error.js";
import { NO_SUCH_TAG_VALUE } from "../../data/errors.js";

export const deleteTagValue = async ({
  tagValueID,
  userID,
}: deleteTagValueParameter) => {
  const tagValue = await tags.readTagValue({ tagValueID, userID });

  if (tagValue === null) {
    throw new CustomError({ id: NO_SUCH_TAG_VALUE });
  }

  const { deletedTagValue } = await tags.deleteTagValue({
    tagValueID,
    userID,
  });

  return { deletedTagValue };
};
