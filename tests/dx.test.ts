import { describe, it, expect } from "vitest";
import { validate, required, minLength } from "../src";

describe("DX improvements", () => {
  it("supports all-errors mode", async () => {
    const schema = {
      username: [
        required(),
        minLength(5),
      ],
    };

    const result = await validate(schema, {
      username: "",
    }, {
      mode: "all",
    });

    expect(result.errors.username?.length).toBeGreaterThan(1);
  });

  it("supports first-error mode", async () => {
    const schema = {
      username: [
        required(),
        minLength(5),
      ],
    };

    const result = await validate(schema, {
      username: "",
    }, {
      mode: "first",
    });

    expect(result.errors.username?.length).toBe(1);
  });
});
