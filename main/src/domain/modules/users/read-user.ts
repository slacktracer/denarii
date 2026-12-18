import { users } from "../../../persistence/persistence.ts";
import type { ReadUserInput } from "../../../types.ts";

export const readUser = ({ userID }: ReadUserInput) =>
  users.readUser({ userID });
