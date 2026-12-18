import type { ItemsSumBySomePropertyInput } from "../../../types.ts";

export const itemsSumBySomeProperty = ({
  list,
  property,
}: ItemsSumBySomePropertyInput) =>
  list.reduce<Record<string, number>>((reduction, item) => {
    const key = item[property];

    if (key === undefined) {
      return reduction;
    }

    reduction[key] = (reduction[key] ?? 0) + item.amount;

    return reduction;
  }, {});
