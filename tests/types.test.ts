import { describe, it, expect } from "vitest";
import { validate, required } from "../src";

type UserForm = {
  username: string;
  email: string;
};

describe("Type Safety", () => {
  it("enforces schema keys", async () => {
    const schema = {
      username: [required()],
      email: [required()],
    };

    const result = await validate<UserForm>(schema, {
      username: "john",
      email: "john@example.com",
    });

    expect(result.valid).toBe(true);
  });

  it("returns typed errors", async () => {
    const schema = {
      username: [required()],
    };

    const result = await validate<UserForm>(schema, {
      username: "",
      email: "test@example.com",
    });

    expect(result.errors.username).toBeDefined();
  });
});
