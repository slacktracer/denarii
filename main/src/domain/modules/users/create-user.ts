import { users } from "../../../persistence/persistence.js";
import type { createUserParameter } from "../../../types.js";

export const createUser = ({ data }: createUserParameter) =>
  users.createUser({
    data,
  });
