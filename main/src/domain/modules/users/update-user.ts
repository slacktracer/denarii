import { users } from "../../../persistence/persistence.ts";
import type { UpdateUserInput } from "../../../types.ts";

export const updateUser = ({ data }: UpdateUserInput) =>
  users.updateUser({
    data,
  });
