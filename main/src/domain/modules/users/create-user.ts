import { users } from "../../../persistence/persistence.ts";
import type { createUserParameter } from "../../../types.ts";

export const createUser = ({ data }: createUserParameter) =>
  users.createUser({
    data,
  });
