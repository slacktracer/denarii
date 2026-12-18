import { users } from "../../../persistence/persistence.ts";
import type { deleteUserParameter } from "../../../types.ts";
import { CustomError } from "../../custom-error.ts";
import { NO_SUCH_ACCOUNT } from "../../data/errors.ts";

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
