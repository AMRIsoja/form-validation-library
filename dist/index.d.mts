type StringSchema = {
    _type: "string";
    rules: Rule[];
    required: () => StringSchema;
    min: (n: number) => StringSchema;
    max: (n: number) => StringSchema;
    email: () => StringSchema;
    optional: () => StringSchema;
};
declare const string: () => StringSchema;

type ValidationResult = {
    valid: boolean;
    message?: string;
};
type Rule = (value: unknown) => ValidationResult | Promise<ValidationResult>;
type FieldSchema = Rule[] | StringSchema;
type Schema<T extends Record<string, any>> = {
    [K in keyof T]?: FieldSchema;
};
type ValidationErrors<T> = {
    [K in keyof T]?: string[];
};
type ValidateOptions = {
    mode?: "all" | "first";
};

declare const validate: <T extends Record<string, any>>(schema: Schema<T>, data: T, options?: ValidateOptions) => Promise<{
    valid: boolean;
    errors: ValidationErrors<T>;
}>;

declare const required: (message?: string) => Rule;

declare const minLength: (min: number, message?: string) => Rule;

declare const maxLength: (max: number, message?: string) => Rule;

declare const email: (message?: string) => Rule;

declare const regex: (pattern: RegExp, message?: string) => Rule;

declare const custom: (validator: (value: unknown) => ValidationResult) => Rule;

declare const customAsync: (validator: (value: unknown) => Promise<ValidationResult>) => Rule;

export { type Rule, type Schema, type ValidationErrors, type ValidationResult, custom, customAsync, email, maxLength, minLength, regex, required, string, validate };
