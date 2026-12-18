import { groups } from "../../../persistence/persistence.ts";
import type { ReadGroupInput } from "../../../types.ts";

export const readGroup = ({ groupID, userID }: ReadGroupInput) =>
  groups.readGroup({ groupID, userID });
