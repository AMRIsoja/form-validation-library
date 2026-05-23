import type { Rule } from "../core/types";

export const minLength = (
  min: number,
  message?: string
): Rule => {
  return (value) => {
    const str = String(value ?? "");

    return {
      valid: str.length >= min,
      message:
        str.length < min
          ? message ||
            `Minimum length is ${min}`
          : undefined,
    };
  };
};
