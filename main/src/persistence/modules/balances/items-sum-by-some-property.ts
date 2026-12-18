export const itemsSumBySomeProperty = ({
  list,
  property,
}: {
  list: ({ amount: number } & Record<string, string | number>)[];
  property: string;
}) =>
  list.reduce<Record<string, number>>((reduction, item) => {
    const key = item[property];

    if (key === undefined) {
      return reduction;
    }

    reduction[key] = (reduction[key] ?? 0) + item.amount;

    return reduction;
  }, {});
