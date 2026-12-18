import type { doesGroupExistsParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const doesGroupExists = ({
  groupID,
  userID,
}: doesGroupExistsParameter) => db.group.exists({ groupID, userID });
