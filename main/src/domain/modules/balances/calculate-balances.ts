import { balances } from "../../../persistence/persistence.ts";
import type { CalculateBalancesInput } from "../../../types.ts";

export const calculateBalances = ({ userID }: CalculateBalancesInput) =>
  balances.calculateBalances({ userID });
