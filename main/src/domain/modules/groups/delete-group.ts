import { groups } from "../../../persistence/persistence.ts";
import type { DeleteGroupInput } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_GROUP } from "../../data/errors.ts";

export const deleteGroup = async ({ groupID, userID }: DeleteGroupInput) => {
  const group = await groups.readGroup({ groupID, userID });

  if (group === null) {
    throw new CustomError({ id: NO_SUCH_GROUP });
  }

  const { deletedGroup } = await groups.deleteGroup({
    groupID,
    userID,
  });

  return { deletedGroup };
};
