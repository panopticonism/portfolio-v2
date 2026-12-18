import { describe, expect, it } from "vitest";
import { toolIcon } from "../tools";

describe("toolIcon", () => {
  it("finds icons from the tech stack and the project tools, ignoring case", () => {
    expect(toolIcon("React")).toBe("/skills/react.svg");
    expect(toolIcon("Sass")).toBe("/skills/sass.webp");
  });

  it("is undefined for a tool without an icon", () => {
    expect(toolIcon("Something new")).toBeUndefined();
  });
});
