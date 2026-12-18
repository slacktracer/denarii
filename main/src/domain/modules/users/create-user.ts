import { users } from "../../../persistence/persistence.ts";
import type { CreateUserInput } from "../../../types.ts";

export const createUser = ({ data }: CreateUserInput) =>
  users.createUser({
    data,
  });
