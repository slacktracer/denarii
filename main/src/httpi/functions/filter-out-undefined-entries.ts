import type {
  DefinedEntries,
  FilterOutUndefinedEntriesInput,
} from "../../types.ts";

export const filterOutUndefinedEntries = <Type extends object>({
  object,
}: FilterOutUndefinedEntriesInput<Type>): DefinedEntries<Type> => {
  const filteredEntries = Object.entries(object).filter(
    ([, value]) => value !== undefined,
  );

  return Object.fromEntries(filteredEntries) as DefinedEntries<Type>;
};
