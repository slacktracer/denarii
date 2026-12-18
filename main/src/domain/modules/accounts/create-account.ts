import { accounts } from "../../../persistence/persistence.ts";
import type { CreateAccountInput } from "../../../types.ts";

export const createAccount = ({ data, userID }: CreateAccountInput) =>
  accounts.createAccount({
    data,
    userID,
  });
