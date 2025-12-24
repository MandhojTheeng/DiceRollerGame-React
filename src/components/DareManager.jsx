import React from 'react';
import { motion } from 'framer-motion';

const DareManager = ({ 
  dareList, 
  onAdd, 
  onRemove, 
  inputVal, 
  setInputVal, 
  maxDares,
  onClosePanel // New prop to close the panel from parent
}) => {
  const isFull = dareList.length >= maxDares;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputVal.trim() || isFull) return;

    // Add the dare
    onAdd(e);

    // If this addition fills the list completely, close the panel
    if (dareList.length + 1 === maxDares) {
      // Small delay to let the list update visually first
      setTimeout(() => {
        if (onClosePanel) onClosePanel();
      }, 300);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
          Custom Dares ({dareList.length}/{maxDares})
        </h3>
        {isFull && (
          <span className="text-xs font-medium text-orange-500 uppercase tracking-wide">
            List Full
          </span>
        )}
      </div>

      {/* Add Dare Form */}
      <form onSubmit={handleAdd} className="flex gap-3 mb-6">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          disabled={isFull}
          placeholder={isFull ? "Maximum dares reached" : "Add a new dare..."}
          className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-base text-slate-800 placeholder-slate-400 
                     focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 
                     disabled:bg-slate-100 disabled:text-slate-400 transition-all"
        />
        <button
          type="submit"
          disabled={isFull || !inputVal.trim()}
          className="px-6 py-3 bg-indigo-600 text-white font-bold uppercase tracking-wider text-sm rounded-xl 
                     hover:bg-indigo-700 active:scale-95 disabled:bg-slate-300 disabled:cursor-not-allowed 
                     transition-all shadow-sm"
        >
          Add
        </button>
      </form>

      {/* Dare List */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {dareList.length === 0 ? (
          <p className="text-center text-slate-400 text-sm py-6">
            No custom dares yet. Add some above!
          </p>
        ) : (
          dareList.map((dare, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-slate-50 px-4 py-3 rounded-xl border border-slate-200"
            >
              <span className="text-base text-slate-800 font-medium truncate pr-4">
                {dare}
              </span>
              <button
                onClick={() => onRemove(index)}
                className="text-slate-400 hover:text-red-500 transition-colors text-xl leading-none"
                aria-label="Remove dare"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default DareManager;