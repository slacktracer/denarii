import type { DoesAccountExistsInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const doesAccountExists = ({
  accountID,
  userID,
}: DoesAccountExistsInput) => db.account.exists({ accountID, userID });
