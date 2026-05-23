import { describe, it, expect } from "vitest";

import {
  validate,
  required,
  minLength,
  maxLength,
  email,
} from "../src";

describe("validate()", () => {
  it("passes valid data", async () => {
    const schema = {
      username: [
        required(),
        minLength(3),
        maxLength(20),
      ],
      email: [
        required(),
        email(),
      ],
    };

    const result = await validate(schema, {
      username: "aziz",
      email: "test@example.com",
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("fails invalid data", async () => {
    const schema = {
      username: [
        required(),
        minLength(3),
      ],
      email: [email()],
    };

    const result = await validate(schema, {
      username: "",
      email: "wrong-email",
    });

    expect(result.valid).toBe(false);

    expect(result.errors).toEqual({
      username: [
        "This field is required",
        "Minimum length is 3",
      ],
      email: ["Invalid email address"],
    });
  });
});
