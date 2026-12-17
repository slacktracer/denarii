export const itemsSumBySomeProperty = ({
  list,
  property,
}: {
  list: ({ amount: number } & Record<string, string | number>)[];
  property: string;
}) =>
  list.reduce<Record<string, number>>((reduction, item) => {
    if (reduction[item[property]] === undefined) {
      reduction[item[property]] = 0;
    }

    reduction[item[property]] += item.amount;

    return reduction;
  }, {});
