import { accounts } from "../../../persistence/persistence.js";
import type { createAccountParameter } from "../../../types.js";

export const createAccount = ({ data, userID }: createAccountParameter) =>
  accounts.createAccount({
    data,
    userID,
  });
