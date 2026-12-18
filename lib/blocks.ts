type Block = { type: string };

const LISTS: Record<string, "ol" | "ul"> = {
  numbered_list_item: "ol",
  bulleted_list_item: "ul",
};

export type BlockGroup<T> = { list: "ol" | "ul" | null; blocks: T[] };

/**
 * Notion returns list items as separate blocks. This puts neighbouring items of
 * the same kind together, so they can share one <ol> or <ul> and be numbered.
 */
export const groupListItems = <T extends Block>(blocks: T[]): BlockGroup<T>[] => {
  const groups: BlockGroup<T>[] = [];

  for (const block of blocks) {
    const list = LISTS[block.type] ?? null;
    const previous = groups[groups.length - 1];

    if (list && previous?.list === list) previous.blocks.push(block);
    else groups.push({ list, blocks: [block] });
  }

  return groups;
};
