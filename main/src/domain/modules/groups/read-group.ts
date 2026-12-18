import { groups } from "../../../persistence/persistence.ts";
import type { readGroupParameter } from "../../../types.ts";

export const readGroup = ({ groupID, userID }: readGroupParameter) =>
  groups.readGroup({ groupID, userID });
