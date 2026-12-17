import type { doesAccountExistsParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const doesAccountExists = ({
  accountID,
  userID,
}: doesAccountExistsParameter) => db.account.exists({ accountID, userID });
