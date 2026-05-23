import { resolveRules } from "./resolveRules";

import type {
  Schema,
  ValidationErrors,
  ValidateOptions,
} from "./types";

export const validate = async <
  T extends Record<string, any>
>(
  schema: Schema<T>,
  data: T,
  options: ValidateOptions = {}
): Promise<{
  valid: boolean;
  errors: ValidationErrors<T>;
}> => {
  const errors: ValidationErrors<T> = {};
  const mode = options.mode ?? "all";

  for (const field in schema) {
    const fieldSchema = schema[field];

    if (!fieldSchema) continue;

    const fieldRules =
      resolveRules(fieldSchema);

    const fieldValue = data[field];

    const fieldErrors: string[] = [];

    for (const rule of fieldRules) {
      const result = await rule(fieldValue);

      if (!result.valid && result.message) {
        fieldErrors.push(result.message);

        if (mode === "first") {
          break;
        }
      }
    }

    if (fieldErrors.length > 0) {
      errors[field] = fieldErrors;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};
