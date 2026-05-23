import type { Rule } from "../core/types";
import { isEmpty } from "../utils/isEmpty";

export const required = (
  message = "This field is required"
): Rule => {
  return (value) => ({
    valid: !isEmpty(value),
    message: isEmpty(value)
      ? message
      : undefined,
  });
};
