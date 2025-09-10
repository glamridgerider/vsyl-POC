import React from 'react';

interface DeleteConfirmModalProps {
  onDelete: () => void;
  onCancel: () => void;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({ onDelete, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
    <div className="bg-white/70 dark:bg-slate-900/70 rounded-2xl shadow-2xl border border-white/30 dark:border-slate-700/40 w-full max-w-sm p-8 relative backdrop-blur-lg">
      <h3 className="text-xl font-extrabold mb-3 text-red-600 tracking-tight drop-shadow-sm">Delete Post</h3>
      <p className="mb-7 text-slate-700 dark:text-slate-200 text-base">Are you sure you want to delete this post? <span className="font-semibold">This action cannot be undone.</span></p>
      <div className="flex gap-3 justify-end">
        <button
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg shadow transition focus:outline-none focus:ring-2 focus:ring-red-400"
          onClick={onDelete}
        >Delete</button>
        <button
          className="bg-white/80 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow transition focus:outline-none"
          onClick={onCancel}
        >Cancel</button>
      </div>
    </div>
  </div>
);

export default DeleteConfirmModal;
