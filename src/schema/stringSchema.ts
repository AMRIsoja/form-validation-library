import type { Rule } from "../core/types";

import { required } from "../rules/required";
import { minLength } from "../rules/minLength";
import { maxLength } from "../rules/maxLength";
import { email as emailRule } from "../rules/email";

export type StringSchema = {
  _type: "string";
  rules: Rule[];

  required: () => StringSchema;
  min: (n: number) => StringSchema;
  max: (n: number) => StringSchema;
  email: () => StringSchema;
  optional: () => StringSchema;
};

export const string = (): StringSchema => {
  const rules: Rule[] = [];

  const api: StringSchema = {
    _type: "string",

    rules,

    required: () => {
      rules.push(required());
      return api;
    },

    min: (n: number) => {
      rules.push(minLength(n));
      return api;
    },

    max: (n: number) => {
      rules.push(maxLength(n));
      return api;
    },

    email: () => {
      rules.push(emailRule());
      return api;
    },

    optional: () => {
      return api;
    },
  };

  return api;
};
