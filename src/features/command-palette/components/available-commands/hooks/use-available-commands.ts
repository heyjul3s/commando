import { useCallback, useMemo } from 'react';
import { COMMANDS } from '../../../../../shared/constants';
import { useCommandPaletteStore } from '../../../store';
import { useWorkspacePreviewStore } from '../../../../workspace-preview/store';
import { getAvailableCommands } from '../../../utils';
import { useScrollActiveCommandIntoView } from './use-scroll-active-command-into-view';
import type { Command } from '../../../../../shared/constants';

export function useAvailableCommands() {
  const palette = useCommandPaletteStore();
  const workspace = useWorkspacePreviewStore();

  const activeIndex = palette.use.activeIndex();
  const query = palette.use.query();

  const { closeCommandPalette, setActiveIndex } = palette.use.actions();
  const { setSelectedCommand } = workspace.use.actions();

  const derived = useMemo(() => getAvailableCommands(COMMANDS, query), [query]);
  const listRef = useScrollActiveCommandIntoView(activeIndex, query);

  const selectCommand = useCallback(
    (command: Command) => {
      setSelectedCommand(command);
      closeCommandPalette();
    },
    [setSelectedCommand, closeCommandPalette],
  );

  const getCommandHandlers = (command: Command, index: number) => {
    // Scrolling can trigger mouseenter under a stationary pointer.
    const handleMouseMove = () => {
      if (index !== activeIndex) {
        setActiveIndex(index);
      }
    };

    const handleClick = () => {
      selectCommand(command);
    };

    return { onClick: handleClick, onMouseMove: handleMouseMove };
  };

  return {
    actions: { getCommandHandlers },
    derived,
    listRef,
    state: { activeIndex },
  };
}
