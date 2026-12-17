import { groups } from "../../../persistence/persistence.js";
import type { readGroupParameter } from "../../../types.js";

export const readGroup = ({ groupID, userID }: readGroupParameter) =>
  groups.readGroup({ groupID, userID });
