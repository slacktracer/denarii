import type { accountHasOperationParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const accountHasOperation = async ({
  accountID,
}: accountHasOperationParameter): Promise<boolean> => {
  const operation = await db.operation.findFirst({
    where: { accountID },
  });

  return operation !== null;
};
