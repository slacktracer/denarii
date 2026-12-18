import type { AccountHasTransferInput } from "../../../types.ts";
import { db } from "../../connect.ts";

export const accountHasTransfer = async ({
  accountID,
}: AccountHasTransferInput): Promise<boolean> => {
  const transfer = await db.transfer.findFirst({
    where: { OR: [{ fromAccountID: accountID }, { toAccountID: accountID }] },
  });

  return transfer !== null;
};
