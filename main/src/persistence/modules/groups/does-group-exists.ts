import type { doesGroupExistsParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const doesGroupExists = ({
  groupID,
  userID,
}: doesGroupExistsParameter) => db.group.exists({ groupID, userID });
