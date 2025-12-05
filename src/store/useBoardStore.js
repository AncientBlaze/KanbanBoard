import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const createId = () =>
  Math.random().toString(36).slice(2) + Date.now().toString(36);

const initialData = () => {
  const card1 = createId();
  const card2 = createId();
  const card3 = createId();
  const todo = createId();
  const inProgress = createId();
  const done = createId();

  return {
    cards: {
      [card1]: { id: card1, title: 'Set up project' },
      [card2]: { id: card2, title: 'Create board layout' },
      [card3]: { id: card3, title: 'Wire up drag & drop' },
    },
    columns: {
      [todo]: {
        id: todo,
        title: 'Todo',
        cardIds: [card1, card2, card3],
      },
      [inProgress]: {
        id: inProgress,
        title: 'In Progress',
        cardIds: [],
      },
      [done]: {
        id: done,
        title: 'Done',
        cardIds: [],
      },
    },
    columnOrder: [todo, inProgress, done],
  };
};

const useBoardStore = create(
  persist(
    (set) => ({
      ...initialData(),

      resetBoard: () => set(initialData()),

      addColumn: (title) =>
        set((state) => {
          const id = createId();
          return {
            columns: {
              ...state.columns,
              [id]: { id, title: title.trim() || 'Untitled', cardIds: [] },
            },
            columnOrder: [...state.columnOrder, id],
          };
        }),

      renameColumn: (columnId, title) =>
        set((state) => ({
          columns: {
            ...state.columns,
            [columnId]: {
              ...state.columns[columnId],
              title: title.trim() || 'Untitled',
            },
          },
        })),

      deleteColumn: (columnId) =>
        set((state) => {
          const { [columnId]: removed, ...restColumns } = state.columns;
          const newCards = { ...state.cards };
          if (removed) {
            removed.cardIds.forEach((cardId) => {
              delete newCards[cardId];
            });
          }
          return {
            columns: restColumns,
            cards: newCards,
            columnOrder: state.columnOrder.filter((id) => id !== columnId),
          };
        }),

      addCard: (columnId, title) =>
        set((state) => {
          const id = createId();
          return {
            cards: {
              ...state.cards,
              [id]: { id, title: title.trim() || 'Untitled card' },
            },
            columns: {
              ...state.columns,
              [columnId]: {
                ...state.columns[columnId],
                cardIds: [...state.columns[columnId].cardIds, id],
              },
            },
          };
        }),

      updateCard: (cardId, title) =>
        set((state) => ({
          cards: {
            ...state.cards,
            [cardId]: {
              ...state.cards[cardId],
              title: title.trim() || 'Untitled card',
            },
          },
        })),

      deleteCard: (cardId, columnId) =>
        set((state) => {
          const newCards = { ...state.cards };
          delete newCards[cardId];
          return {
            cards: newCards,
            columns: {
              ...state.columns,
              [columnId]: {
                ...state.columns[columnId],
                cardIds: state.columns[columnId].cardIds.filter(
                  (id) => id !== cardId
                ),
              },
            },
          };
        }),

      moveColumn: (sourceIndex, destIndex) =>
        set((state) => {
          const newOrder = Array.from(state.columnOrder);
          const [removed] = newOrder.splice(sourceIndex, 1);
          newOrder.splice(destIndex, 0, removed);
          return { columnOrder: newOrder };
        }),

      moveCard: ({ sourceColId, destColId, sourceIndex, destIndex }) =>
        set((state) => {
          const sourceCol = state.columns[sourceColId];
          const destCol = state.columns[destColId];
          if (!sourceCol || !destCol) return state;

          const sourceCardIds = Array.from(sourceCol.cardIds);
          const [movedCardId] = sourceCardIds.splice(sourceIndex, 1);
          if (!movedCardId) return state;

          if (sourceColId === destColId) {
            const newCardIds = sourceCardIds;
            newCardIds.splice(destIndex, 0, movedCardId);
            return {
              columns: {
                ...state.columns,
                [sourceColId]: { ...sourceCol, cardIds: newCardIds },
              },
            };
          } else {
            const destCardIds = Array.from(destCol.cardIds);
            destCardIds.splice(destIndex, 0, movedCardId);
            return {
              columns: {
                ...state.columns,
                [sourceColId]: { ...sourceCol, cardIds: sourceCardIds },
                [destColId]: { ...destCol, cardIds: destCardIds },
              },
            };
          }
        }),
    }),
    {
      name: 'minimal-trello-board',
    }
  )
);

export default useBoardStore;
