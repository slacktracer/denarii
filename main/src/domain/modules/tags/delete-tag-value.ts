import { tags } from "../../../persistence/persistence.ts";
import type { deleteTagValueParameter } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_TAG_VALUE } from "../../data/errors.ts";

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
