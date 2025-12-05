import React, { useState } from 'react';
import useBoardStore from '../store/useBoardStore';

function AddCard({ columnId }) {
  const addCard = useBoardStore((s) => s.addCard);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');

  const handleAdd = () => {
    if (!title.trim()) return;
    addCard(columnId, title);
    setTitle('');
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="text-xs text-slate-300 hover:text-indigo-300 hover:bg-slate-800 w-full rounded-md px-2 py-1 text-left"
      >
        + Add card
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <textarea
        autoFocus
        rows={2}
        className="w-full text-sm bg-slate-900 border border-slate-700 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleAdd();
          }
          if (e.key === 'Escape') setOpen(false);
        }}
      />
      <div className="flex gap-2">
        <button
          onClick={handleAdd}
          className="text-xs px-3 py-1 rounded-md bg-indigo-500 hover:bg-indigo-600 text-white"
        >
          Add
        </button>
        <button
          onClick={() => setOpen(false)}
          className="text-xs px-3 py-1 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AddCard;
