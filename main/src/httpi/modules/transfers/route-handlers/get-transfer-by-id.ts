import type { Request, Response } from "express";

import { transfers } from "../../../../domain/domain.ts";

const { readTransfer } = transfers;

export const getTransferByID = async (
  request: Request<{ transferID: string }>,
  response: Response,
) => {
  const { userID } = request.session.user;

  const { transferID } = request.params;

  const transfer = await readTransfer({ transferID, userID });

  response.json(transfer);
};
