import type { accountHasOperationParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const accountHasOperation = async ({
  accountID,
}: accountHasOperationParameter): Promise<boolean> => {
  const operation = await db.operation.findFirst({
    where: { accountID },
  });

  return operation !== null;
};
