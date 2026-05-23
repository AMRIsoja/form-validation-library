import type { Rule, ValidationResult } from "../core/types";

export const customAsync = (
  validator: (value: unknown) => Promise<ValidationResult>
): Rule => {
  return async (value) => {
    return await validator(value);
  };
};
