import { tags } from "../../../persistence/persistence.ts";
import type { deleteTagKeyParameter } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_TAG_KEY } from "../../data/errors.ts";

export const deleteTagKey = async ({
  tagKeyID,
  userID,
}: deleteTagKeyParameter) => {
  const tagKey = await tags.readTagKey({ tagKeyID, userID });

  if (tagKey === null) {
    throw new CustomError({ id: NO_SUCH_TAG_KEY });
  }

  const { deletedTagKey } = await tags.deleteTagKey({
    tagKeyID,
    userID,
  });

  return { deletedTagKey };
};
