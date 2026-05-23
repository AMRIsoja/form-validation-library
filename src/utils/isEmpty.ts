export const isEmpty = (value: unknown): boolean => {
  return (
    value === null ||
    value === undefined ||
    value === ""
  );
};
