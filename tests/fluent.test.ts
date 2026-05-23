import { describe, it, expect } from "vitest";

import {
  validate,
  string,
} from "../src";

describe("Fluent API", () => {
  it("supports fluent schemas directly", async () => {
    const schema = {
      username: string()
        .required()
        .min(3)
        .max(10),

      email: string()
        .required()
        .email(),
    };

    const result = await validate(schema, {
      username: "ab",
      email: "wrong-email",
    });

    expect(result.valid).toBe(false);

    expect(result.errors.username)
      .toBeDefined();

    expect(result.errors.email)
      .toBeDefined();
  });

  it("passes valid fluent validation", async () => {
    const schema = {
      username: string()
        .required()
        .min(3),

      email: string()
        .required()
        .email(),
    };

    const result = await validate(schema, {
      username: "john",
      email: "john@example.com",
    });

    expect(result.valid).toBe(true);
  });
});
