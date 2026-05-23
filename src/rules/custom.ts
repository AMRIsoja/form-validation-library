import type {
  Rule,
  ValidationResult,
} from "../core/types";

export const custom = (
  validator: (
    value: unknown
  ) => ValidationResult
): Rule => {
  return validator;
};
