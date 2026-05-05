import { describe, it, expect } from "vitest";
import { createMessage, isValidMessage } from "../src/utils.js";

describe("Utils", () => {
  it("should create a valid message", () => {
    const msg = createMessage("test", "hello");
    expect(msg.type).toBe("test");
    expect(msg.payload).toBe("hello");
    expect(msg.timestamp).toBeLessThanOrEqual(Date.now());
  });

  it("should validate message structure", () => {
    const valid = { type: "t", payload: "p", timestamp: 123 };
    const invalid = { type: "t" };
    expect(isValidMessage(valid)).toBe(true);
    expect(isValidMessage(invalid)).toBe(false);
  });
});
