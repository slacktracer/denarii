import { users } from "../../../persistence/persistence.ts";
import type { readUserByUsernameParameter } from "../../../types.ts";

export const readUserByUsername = ({ username }: readUserByUsernameParameter) =>
  users.readUserByUsername({ username });
