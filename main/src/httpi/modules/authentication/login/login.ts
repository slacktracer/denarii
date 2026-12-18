import bcrypt from "bcrypt";

import { users } from "../../../../domain/domain.ts";
import type { LoginInput } from "../../../../types.ts";

export const login = async ({ password, username }: LoginInput) => {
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
