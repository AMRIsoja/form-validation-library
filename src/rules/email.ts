import type { Rule } from "../core/types";

const EMAIL_REGEX =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const email = (
  message = "Invalid email address"
): Rule => {
  return (value) => {
    const str = String(value ?? "");

    return {
      valid: EMAIL_REGEX.test(str),
      message:
        !EMAIL_REGEX.test(str)
          ? message
          : undefined,
    };
  };
};
