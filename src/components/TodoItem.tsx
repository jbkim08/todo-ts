import React, { useState, useRef, useEffect } from 'react';
import type { Todo, Priority } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}

const priorityColors: Record<Priority, string> = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Low: 'bg-green-100 text-green-700 border-green-200',
};

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isDeleting, setIsDeleting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
        onDelete(todo.id);
    }, 300); // Wait for animation
  };

  const handleUpdate = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText);
      setIsEditing(false);
    } else {
        setEditText(todo.text);
        setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleUpdate();
    if (e.key === 'Escape') {
        setEditText(todo.text);
        setIsEditing(false);
    }
  };

  return (
    <div
      className={`
        group flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm transition-all duration-300
        ${todo.isCompleted ? 'bg-gray-50' : 'hover:shadow-md hover:-translate-y-0.5'}
        ${isDeleting ? 'opacity-0 transform translate-x-full' : 'opacity-100'}
      `}
    >
      <input
        type="checkbox"
        checked={todo.isCompleted}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-colors"
      />
      
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={handleKeyDown}
            className="w-full px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ) : (
          <span
            onClick={() => !todo.isCompleted && setIsEditing(true)}
            className={`
              block truncate cursor-pointer select-none transition-all duration-300
              ${todo.isCompleted ? 'text-gray-400 line-through decoration-gray-400' : 'text-gray-800'}
            `}
            title="클릭하여 수정"
          >
            {todo.text}
          </span>
        )}
      </div>

      <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${priorityColors[todo.priority]}`}>
        {todo.priority === 'High' ? '필수' : todo.priority === 'Medium' ? '중요' : '안중요'}
      </span>

      <button
        onClick={handleDelete}
        className="p-2 text-gray-400 hover:text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
        aria-label="Delete todo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
};
