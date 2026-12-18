import { users } from "../../../persistence/persistence.js";
import type { deleteUserParameter } from "../../../types.js";
import { CustomError } from "../../custom-error.js";
import { NO_SUCH_ACCOUNT } from "../../data/errors.js";

export const deleteUser = async ({ userID }: deleteUserParameter) => {
  const user = await users.readUser({ userID });

  if (user === null) {
    throw new CustomError({ id: NO_SUCH_ACCOUNT });
  }

  const { deletedUser } = await users.deleteUser({
    userID,
  });

  return { deletedUser };
};
