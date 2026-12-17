import type { deleteOperationParameter } from "../../../types.js";
import { db } from "../../connect.js";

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
