import { accounts } from "../../../persistence/persistence.ts";
import type { createAccountParameter } from "../../../types.ts";

export const createAccount = ({ data, userID }: createAccountParameter) =>
  accounts.createAccount({
    data,
    userID,
  });
