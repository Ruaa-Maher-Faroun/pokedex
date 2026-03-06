import { describe, expect, test } from "vitest";
import { Cache } from "../cache_class.js";

describe("Cache", () => {
  test("stores and retrieves a value by key", () => {
    const cache = new Cache(1000);
    cache.add("test-key", "hello");

    const result = cache.get<string>("test-key");

    expect(result).toBe("hello");
    cache.stopReapLoop();
  });
});