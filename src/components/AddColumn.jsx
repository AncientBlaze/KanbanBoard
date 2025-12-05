import React, { useState } from 'react';
import useBoardStore from '../store/useBoardStore';

function AddColumn() {
  const addColumn = useBoardStore((s) => s.addColumn);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');

  const handleAdd = () => {
    if (!title.trim()) return;
    addColumn(title);
    setTitle('');
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-72 shrink-0 rounded-xl border border-dashed border-slate-700 text-slate-300 px-3 py-2 text-sm hover:border-indigo-500 hover:text-indigo-300 hover:bg-slate-900/50"
      >
        + Add column
      </button>
    );
  }

  return (
    <div className="w-72 shrink-0 rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 space-y-2">
      <input
        autoFocus
        className="w-full text-sm bg-slate-800 border border-slate-700 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        placeholder="Column title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleAdd();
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

export default AddColumn;
