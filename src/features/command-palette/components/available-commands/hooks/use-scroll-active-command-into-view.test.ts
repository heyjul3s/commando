import { renderHook } from '@testing-library/react';
import { useScrollActiveCommandIntoView } from './use-scroll-active-command-into-view';

function setup(rowTop: number) {
  const list = document.createElement('div');
  const option = document.createElement('button');

  option.setAttribute('aria-selected', 'true');
  list.append(option);
  list.scrollTop = 100;

  Object.defineProperty(list, 'clientHeight', { value: 80 });

  vi.spyOn(list, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 20, 100, 80));

  const optionBounds = vi
    .spyOn(option, 'getBoundingClientRect')
    .mockReturnValue(new DOMRect(0, rowTop, 100, 20));

  const { rerender } = renderHook(
    ({ activeIndex, query }) => {
      const ref = useScrollActiveCommandIntoView(activeIndex, query);
      ref.current = list;
    },
    { initialProps: { activeIndex: 0, query: '' } },
  );

  return { list, optionBounds, rerender };
}

describe('useScrollActiveCommandIntoView', () => {
  it.each([
    { rowTop: 10, scrollTop: 90 },
    { rowTop: 40, scrollTop: 100 },
    { rowTop: 90, scrollTop: 110 },
  ])('sets scrollTop to $scrollTop for a row at $rowTop', ({ rowTop, scrollTop }) => {
    const { list } = setup(rowTop);
    expect(list.scrollTop).toBe(scrollTop);
  });

  it('reveals the active option when the query changes at the same index', () => {
    const { list, optionBounds, rerender } = setup(40);
    optionBounds.mockReturnValue(new DOMRect(0, 90, 100, 20));
    rerender({ activeIndex: 0, query: 'projects' });
    expect(list.scrollTop).toBe(110);
  });
});
