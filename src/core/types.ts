import type { StringSchema } from "../schema/stringSchema";

export type ValidationResult = {
  valid: boolean;
  message?: string;
};

export type Rule = (
  value: unknown
) => ValidationResult | Promise<ValidationResult>;

export type FieldSchema =
  | Rule[]
  | StringSchema;

export type Schema<T extends Record<string, any>> = {
  [K in keyof T]?: FieldSchema;
};

export type ValidationErrors<T> = {
  [K in keyof T]?: string[];
};

export type ValidateOptions = {
  mode?: "all" | "first";
};
