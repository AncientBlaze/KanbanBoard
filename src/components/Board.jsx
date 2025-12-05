import React, { useState } from 'react';
import {
  DragDropContext,
  Droppable,
} from '@hello-pangea/dnd';
import useBoardStore from '../store/useBoardStore';
import Column from './Column';
import AddColumn from './AddColumn';
import { RiKanbanView2 } from "react-icons/ri";

function Board() {
  const columns = useBoardStore((s) => s.columns);
  const columnOrder = useBoardStore((s) => s.columnOrder);
  const cards = useBoardStore((s) => s.cards);
  const resetBoard = useBoardStore((s) => s.resetBoard);
  const moveColumn = useBoardStore((s) => s.moveColumn);
  const moveCard = useBoardStore((s) => s.moveCard);

  const [filter, setFilter] = useState('');

  const handleDragEnd = (result) => {
    const { destination, source, type } = result;
    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    if (type === 'column') {
      moveColumn(source.index, destination.index);
      return;
    }

    moveCard({
      sourceColId: source.droppableId,
      destColId: destination.droppableId,
      sourceIndex: source.index,
      destIndex: destination.index,
    });
  };

  return (
    <div className="flex-1 overflow-hidden">
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500 text-sm font-bold">
            <RiKanbanView2 />
          </span>
          <h1 className="text-lg font-semibold tracking-tight">
            Kanban Board Minimal Project
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <input
            className="rounded-md bg-slate-900 border border-slate-700 px-3 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Search cards…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </header>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable
          droppableId="board"
          type="column"
          direction="horizontal"
        >
          {(provided) => (
            <div
              className="h-full w-full overflow-x-auto scrollbar-thin"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              <div className="flex items-start gap-4 px-4 py-4 min-h-full">
                {columnOrder.map((columnId, index) => {
                  const column = columns[columnId];
                  if (!column) return null;

                  const columnCards = column.cardIds
                    .map((cardId) => cards[cardId])
                    .filter(Boolean)
                    .filter((card) =>
                      card.title
                        .toLowerCase()
                        .includes(filter.toLowerCase())
                    );

                  return (
                    <Column
                      key={column.id}
                      column={column}
                      cards={columnCards}
                      index={index}
                    />
                  );
                })}

                {provided.placeholder}

                <AddColumn />
              </div>
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default Board;
