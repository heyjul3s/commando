import { useEffect, useRef } from 'react';

export function useScrollActiveCommandIntoView(activeIndex: number, query: string) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const option = list?.querySelector('[aria-selected="true"]');

    if (!list || !option) {
      return;
    }

    const bounds = list.getBoundingClientRect();
    const row = option.getBoundingClientRect();
    const top = bounds.top + list.clientTop;
    const bottom = top + list.clientHeight;

    if (row.top < top) {
      list.scrollTop += row.top - top;
    } else if (row.bottom > bottom) {
      list.scrollTop += row.bottom - bottom;
    }
  }, [activeIndex, query]);

  return listRef;
}
