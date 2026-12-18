import { users } from "../../../persistence/persistence.ts";
import type { updateUserParameter } from "../../../types.ts";

export const updateUser = ({ data }: updateUserParameter) =>
  users.updateUser({
    data,
  });
