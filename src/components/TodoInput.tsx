import React, { useState } from 'react';
import type { Priority } from '../types/todo';

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      setIsModalOpen(true);
    }
  };

  const handleSelectPriority = (priority: Priority) => {
    onAdd(text, priority);
    setText('');
    setIsModalOpen(false);
  };

  return (
    <>
      <form onSubmit={handleOpenModal} className="flex gap-3 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="무엇을 해야 하나요?"
          className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 active:transform active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          추가
        </button>
      </form>

      {/* Priority selection modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm transform animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">우선순위를 선택해주세요</h2>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleSelectPriority('High')}
                className="w-full py-3 px-4 bg-red-50 text-red-700 font-semibold rounded-xl border border-red-100 hover:bg-red-100 transition-colors flex items-center justify-between"
              >
                <span>필수 (High)</span>
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
              </button>
              <button
                onClick={() => handleSelectPriority('Medium')}
                className="w-full py-3 px-4 bg-yellow-50 text-yellow-700 font-semibold rounded-xl border border-yellow-100 hover:bg-yellow-100 transition-colors flex items-center justify-between"
              >
                <span>중요 (Medium)</span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
              </button>
              <button
                onClick={() => handleSelectPriority('Low')}
                className="w-full py-3 px-4 bg-green-50 text-green-700 font-semibold rounded-xl border border-green-100 hover:bg-green-100 transition-colors flex items-center justify-between"
              >
                <span>안중요 (Low)</span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </button>
            </div>
            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-6 w-full py-2 text-gray-500 font-medium hover:text-gray-700 transition-colors"
            >
              취소
            </button>
          </div>
        </div>
      )}
    </>
  );
};
