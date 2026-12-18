import type { DoesGroupExistsInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const doesGroupExists = ({ groupID, userID }: DoesGroupExistsInput) =>
  db.group.exists({ groupID, userID });
