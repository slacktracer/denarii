import { balances } from "../../../persistence/persistence.js";
import type { calculateBalancesParameter } from "../../../types.js";

export const calculateBalances = ({ userID }: calculateBalancesParameter) =>
  balances.calculateBalances({ userID });
