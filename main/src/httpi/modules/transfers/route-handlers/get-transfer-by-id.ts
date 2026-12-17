import type { Request, Response } from "express";

import { transfers } from "../../../../domain/domain.js";

const { readTransfer } = transfers;

export const getTransferByID = async (request: Request, response: Response) => {
  const { userID } = request.session.user;

  const { transferID } = request.params;

  const transfer = await readTransfer({ transferID, userID });

  response.json(transfer);
};
