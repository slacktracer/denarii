import { randomUUID } from "crypto";

import type { createTransferParameter } from "../../../types.ts";
import { db } from "../../connect.ts";

export const createTransfer = ({ data, userID }: createTransferParameter) => {
  const {
    amount,
    at,
    atTimezone,
    comments,
    confirmed,
    createdAtTimezone,
    fromAccountID,
    toAccountID,
    transferID,
  } = data;

  const createdTransfer = db.transfer.create({
    data: {
      amount,
      at,
      atTimezone,
      comments,
      confirmed,
      createdAt: new Date(),
      createdAtTimezone,
      fromAccountID,
      toAccountID,
      transferID: transferID ?? randomUUID(),
      userID,
    },
    include: {
      fromAccount: {
        select: {
          accountID: true,
          name: true,
        },
      },
      toAccount: {
        select: {
          accountID: true,
          name: true,
        },
      },
    },
  });

  return createdTransfer;
};
