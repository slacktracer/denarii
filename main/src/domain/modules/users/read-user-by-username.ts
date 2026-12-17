import { users } from "../../../persistence/persistence.js";
import type { readUserByUsernameParameter } from "../../../types.js";

export const readUserByUsername = ({ username }: readUserByUsernameParameter) =>
  users.readUserByUsername({ username });
