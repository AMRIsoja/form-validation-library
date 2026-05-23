import { describe, it, expect } from "vitest";
import { validate, required, customAsync } from "../src";

const fakeApiCheck = async (username: string) => {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      resolve(username === "admin");
    }, 50);
  });
};

describe("async validation", () => {
  it("handles async custom validation", async () => {
    const schema = {
      username: [
        required(),
        customAsync(async (value) => {
          const exists = await fakeApiCheck(String(value));

          return {
            valid: !exists,
            message: exists
              ? "Username already taken"
              : undefined,
          };
        }),
      ],
    };

    const result = await validate(schema, {
      username: "admin",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.username).toContain(
      "Username already taken"
    );
  });

  it("passes async validation", async () => {
    const schema = {
      username: [
        customAsync(async (value) => {
          return {
            valid: true,
          };
        }),
      ],
    };

    const result = await validate(schema, {
      username: "user1",
    });

    expect(result.valid).toBe(true);
  });
});
