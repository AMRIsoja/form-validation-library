import type { Rule } from "./types";

export const runRules = async (
  value: unknown,
  rules: Rule[]
): Promise<string[]> => {
  const errors: string[] = [];

  for (const rule of rules) {
    const result = await Promise.resolve(rule(value));

    if (!result.valid && result.message) {
      errors.push(result.message);
    }
  }

  return errors;
};
