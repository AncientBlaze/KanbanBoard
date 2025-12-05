import React, { useState } from 'react';
import useBoardStore from '../store/useBoardStore';

function CardItem({ card, isDragging, columnId }) {
  const updateCard = useBoardStore((s) => s.updateCard);
  const deleteCard = useBoardStore((s) => s.deleteCard);

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(card.title);

  const handleBlur = () => {
    updateCard(card.id, title);
    setEditing(false);
  };

  return (
    <div
      className={`rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm shadow-sm ${
        isDragging ? 'ring-2 ring-indigo-500 shadow-lg' : ''
      }`}
    >
      {editing ? (
        <textarea
          autoFocus
          rows={2}
          className="w-full bg-transparent resize-none outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleBlur();
            }
          }}
        />
      ) : (
        <button
          className="w-full text-left"
          onClick={() => setEditing(true)}
        >
          {card.title}
        </button>
      )}

      <div className="mt-1 flex justify-end">
        <button
          onClick={() => deleteCard(card.id, columnId)}
          className="text-[10px] text-slate-400 hover:text-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default CardItem;
