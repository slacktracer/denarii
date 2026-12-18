import type { doesAccountExistsParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const doesAccountExists = ({
  accountID,
  userID,
}: doesAccountExistsParameter) => db.account.exists({ accountID, userID });
