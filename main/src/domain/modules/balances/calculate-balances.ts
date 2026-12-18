import { balances } from "../../../persistence/persistence.ts";
import type { calculateBalancesParameter } from "../../../types.ts";

export const calculateBalances = ({ userID }: calculateBalancesParameter) =>
  balances.calculateBalances({ userID });
