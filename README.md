# Form Validation Library

A lightweight TypeScript-first form validation library with async support, fluent API design, and composable validation rules.

Built to provide a clean developer experience inspired by modern validation libraries like Zod and Yup.

---

## ✨ Features

- ✅ TypeScript-first API
- ✅ Fluent / chainable validation
- ✅ Async validation support
- ✅ Composable validation rules
- ✅ Generic schema typing
- ✅ Validation modes
- ✅ Lightweight architecture
- ✅ ESM + CommonJS support
- ✅ Full test coverage with Vitest

---

## 📦 Installation

```bash
npm install form-validation-library
```

---

## 🚀 Quick Start

```ts
import { validate, string } from "form-validation-library";

const schema = {
  username: string()
    .required()
    .min(3)
    .max(20),

  email: string()
    .required()
    .email(),
};

const result = await validate(schema, {
  username: "john",
  email: "john@example.com",
});

console.log(result);
```

---

## ✅ Validation Result

```ts
{
  valid: true,
  errors: {}
}
```

Example failed validation:

```ts
{
  valid: false,
  errors: {
    username: ["Minimum length is 3"],
    email: ["Invalid email address"]
  }
}
```

---

# 🧩 API Reference

---

## `validate(schema, data, options?)`

Validates data against a schema.

### Example

```ts
const result = await validate(schema, data);
```

### Parameters

| Parameter | Type | Description |
|---|---|---|
| `schema` | `Schema<T>` | Validation schema |
| `data` | `T` | Data to validate |
| `options` | `ValidateOptions` | Validation options |

---

# 🧠 Validation Modes

Control how validation errors are collected.

---

## `"all"` Mode (default)

Collects all validation errors.

```ts
await validate(schema, data, {
  mode: "all",
});
```

---

## `"first"` Mode

Stops validation at the first error per field.

```ts
await validate(schema, data, {
  mode: "first",
});
```

---

# 🔥 Fluent Validation API

---

## `string()`

Creates a fluent string validation schema.

### Example

```ts
string()
  .required()
  .min(3)
  .max(20)
  .email();
```

---

# 📚 Validation Rules

---

## `.required(message?)`

Marks a field as required.

```ts
string().required();
```

Custom message:

```ts
string().required("Username is required");
```

---

## `.min(length, message?)`

Minimum string length.

```ts
string().min(3);
```

---

## `.max(length, message?)`

Maximum string length.

```ts
string().max(20);
```

---

## `.email(message?)`

Validates email format.

```ts
string().email();
```

---

# ⚡ Async Validation

Supports async validation rules.

Example:

```ts
import {
  validate,
  customAsync,
} from "form-validation-library";

const schema = {
  username: [
    customAsync(async (value) => {
      const exists = await fakeApiCheck(value);

      return {
        valid: !exists,
        message: exists
          ? "Username already taken"
          : undefined,
      };
    }),
  ],
};
```

---

# 🧪 Testing

Run tests:

```bash
npm test
```

Run coverage:

```bash
npm run coverage
```

---

# 🏗 Build

Build the library:

```bash
npm run build
```

---

# 📁 Project Structure

```txt
src/
├── core/
├── rules/
├── schema/
├── utils/
└── index.ts
```

---

# 🛠 Tech Stack

- TypeScript
- Vitest
- tsup
- Node.js

---

# 🎯 Design Goals

This library was built to focus on:

- Excellent developer experience
- Strong type safety
- Lightweight architecture
- Fluent API design
- Async-first validation
- Clean extensibility

---

# 📦 Generated Outputs

The package ships with:

- ESM build
- CommonJS build
- Type declarations (`.d.ts`)

---

# 🔮 Future Improvements

Planned future upgrades include:

- Nested object validation
- Array schemas
- Schema inference
- Transformations
- Coercion
- React form integration
- Browser optimization

---

# 🤝 Contributing

Contributions, issues, and feature requests are welcome.

---

# 📄 License

MIT License

---

# ⭐ Inspiration

Inspired by the developer experience of:

- Zod
- Yup
- Joi

while maintaining a lightweight educational architecture.
