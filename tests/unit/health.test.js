import { describe, it, expect } from "vitest";

describe("Health unit test", () => {
  it('Says "Hello World"', () => {
    const result = sayHelloWorld();
    expect(result).toBe("Hello World");
  });
});

function sayHelloWorld() {
  return "Hello World";
}
