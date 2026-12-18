import type { DeleteOperationInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const deleteOperation = async ({
  operationID,
  userID,
}: DeleteOperationInput) => {
  const result = await db.operation.update({
    data: {
      deleted: true,
    },
    where: { operationID, userID },
  });

  return { deletedOperation: result };
};
