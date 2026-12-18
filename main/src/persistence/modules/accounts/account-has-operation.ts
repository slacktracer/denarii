import type { AccountHasOperationInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const accountHasOperation = async ({
  accountID,
}: AccountHasOperationInput): Promise<boolean> => {
  const operation = await db.operation.findFirst({
    where: { accountID },
  });

  return operation !== null;
};
