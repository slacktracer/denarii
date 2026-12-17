import { users } from "../../../persistence/persistence.js";
import type { readUserParameter } from "../../../types.js";

export const readUser = ({ userID }: readUserParameter) =>
  users.readUser({ userID });
