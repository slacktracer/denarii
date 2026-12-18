import { users } from "../../../persistence/persistence.ts";
import type { ReadUserByUsernameInput } from "../../../types.ts";

export const readUserByUsername = ({ username }: ReadUserByUsernameInput) =>
  users.readUserByUsername({ username });
