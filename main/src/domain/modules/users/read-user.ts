import { users } from "../../../persistence/persistence.ts";
import type { readUserParameter } from "../../../types.ts";

export const readUser = ({ userID }: readUserParameter) =>
  users.readUser({ userID });
