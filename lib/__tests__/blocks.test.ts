import { describe, expect, it } from "vitest";
import { groupListItems } from "../blocks";

const block = (id: number, type: string) => ({ id, type });

describe("groupListItems", () => {
  it("groups neighbouring items and starts a new list after other content", () => {
    const groups = groupListItems([
      block(1, "paragraph"),
      block(2, "numbered_list_item"),
      block(3, "numbered_list_item"),
      block(4, "bulleted_list_item"),
      block(5, "code"),
      block(6, "numbered_list_item"),
    ]);

    expect(groups.map(({ list, blocks }) => [list, blocks.map(({ id }) => id)])).toEqual([
      [null, [1]],
      ["ol", [2, 3]],
      ["ul", [4]],
      [null, [5]],
      ["ol", [6]],
    ]);
  });

  it("never groups blocks that aren't list items", () => {
    expect(groupListItems([block(1, "paragraph"), block(2, "paragraph")])).toHaveLength(2);
  });
});
