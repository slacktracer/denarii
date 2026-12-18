import type { deleteOperationParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteOperation = async ({
  operationID,
  userID,
}: deleteOperationParameter) => {
  const result = await db.operation.update({
    data: {
      deleted: true,
    },
    where: { operationID, userID },
  });

  return { deletedOperation: result };
};
