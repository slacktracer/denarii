import type { Request, Response } from "express";

import { transfers } from "../../../../domain/domain.ts";
import { getSessionUser } from "../../../functions/get-session-user.ts";

const { readTransfer } = transfers;

export const getTransferByID = async (
  request: Request<{ transferID: string }>,
  response: Response,
) => {
  const { userID } = getSessionUser({ request });

  const { transferID } = request.params;

  const transfer = await readTransfer({ transferID, userID });

  response.json(transfer);
};
