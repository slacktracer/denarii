import type { accountHasTransferParameter } from "../../../types.js";
import { db } from "../../connect.js";

export const accountHasTransfer = async ({
  accountID,
}: accountHasTransferParameter): Promise<boolean> => {
  const transfer = await db.transfer.findFirst({
    where: { OR: [{ fromAccountID: accountID }, { toAccountID: accountID }] },
  });

  return transfer !== null;
};
