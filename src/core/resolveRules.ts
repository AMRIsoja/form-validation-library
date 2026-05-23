import type {
  FieldSchema,
  Rule,
} from "./types";

export const resolveRules = (
  schema: FieldSchema
): Rule[] => {
  if (Array.isArray(schema)) {
    return schema;
  }

  return schema.rules;
};
