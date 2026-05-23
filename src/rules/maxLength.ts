import type { Rule } from "../core/types";

export const maxLength = (
  max: number,
  message?: string
): Rule => {
  return (value) => {
    const str = String(value ?? "");

    return {
      valid: str.length <= max,
      message:
        str.length > max
          ? message ||
            `Maximum length is ${max}`
          : undefined,
    };
  };
};
