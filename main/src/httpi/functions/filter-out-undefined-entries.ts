export const filterOutUndefinedEntries = ({
  object,
}: {
  object: Record<string, unknown>;
}) => {
  const filteredEntries = Object.entries(object).filter(
    ([, value]) => value !== undefined,
  );

  return Object.fromEntries(filteredEntries);
};
