import React, { useState } from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import useBoardStore from '../store/useBoardStore';
import CardItem from './CardItem';
import AddCard from './AddCard';

function Column({ column, cards, index }) {
  const renameColumn = useBoardStore((s) => s.renameColumn);
  const deleteColumn = useBoardStore((s) => s.deleteColumn);

  const [editingTitle, setEditingTitle] = useState(false);
  const [title, setTitle] = useState(column.title);

  const handleTitleBlur = () => {
    renameColumn(column.id, title);
    setEditingTitle(false);
  };

  return (
    <Draggable draggableId={column.id} index={index}>
      {(providedCol) => (
        <div
          ref={providedCol.innerRef}
          {...providedCol.draggableProps}
          className="w-72 shrink-0"
        >
          <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-sm flex flex-col max-h-[calc(100vh-6rem)]">
            <div
              className="flex items-center justify-between px-3 pt-3 pb-2 gap-2 cursor-grab active:cursor-grabbing"
              {...providedCol.dragHandleProps}
            >
              {editingTitle ? (
                <input
                  autoFocus
                  className="w-full text-sm font-semibold bg-slate-800 border border-slate-700 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onBlur={handleTitleBlur}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleTitleBlur();
                  }}
                />
              ) : (
                <button
                  className="text-sm font-semibold text-left truncate"
                  onClick={() => setEditingTitle(true)}
                >
                  {column.title}
                </button>
              )}

              <button
                onClick={() => deleteColumn(column.id)}
                className="text-slate-400 hover:text-red-400 text-xs px-2 py-1 rounded-md hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <Droppable droppableId={column.id} type="card">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`flex-1 px-3 pb-2 space-y-2 overflow-y-auto scrollbar-thin ${
                    snapshot.isDraggingOver ? 'bg-slate-800/60' : ''
                  }`}
                >
                  {cards.map((card, index) => (
                    <Draggable
                      key={card.id}
                      draggableId={card.id}
                      index={index}
                    >
                      {(providedCard, snapshotCard) => (
                        <div
                          ref={providedCard.innerRef}
                          {...providedCard.draggableProps}
                          {...providedCard.dragHandleProps}
                        >
                          <CardItem
                            card={card}
                            isDragging={snapshotCard.isDragging}
                            columnId={column.id}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>

            <div className="px-3 pb-3 pt-1 border-t border-slate-800">
              <AddCard columnId={column.id} />
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}

export default Column;
