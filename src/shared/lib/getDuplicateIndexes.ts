export const getDuplicateIndexes = (values: string[]) => {
  const seen = new Set<string>();
  const duplicates: number[] = [];

  values.forEach((value, index) => {
    if (seen.has(value)) {
      duplicates.push(index);
    }
    seen.add(value);
  });

  return duplicates;
};
