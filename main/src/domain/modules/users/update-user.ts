import { users } from "../../../persistence/persistence.js";
import type { updateUserParameter } from "../../../types.js";

export const updateUser = ({ data }: updateUserParameter) =>
  users.updateUser({
    data,
  });
