import bcrypt from "bcrypt";

import { users } from "../../../../domain/domain.js";
import type { loginParameter } from "../../../../types.js";

export const login = async ({ password, username }: loginParameter) => {
  const user = await users.readUserByUsername({ username });

  if (user === null) {
    return false;
  }

  const { password: passwordHash, ...userWithoutPassword } = user;

  const passwordMatches = await bcrypt.compare(password, passwordHash);

  if (passwordMatches === false) {
    return false;
  }

  return userWithoutPassword;
};
