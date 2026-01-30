import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import type { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onUpdate }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
        <p className="text-lg font-medium">할 일이 없습니다. 🎉</p>
        <p className="text-sm mt-1">새로운 할 일을 추가해보세요!</p>
      </div>
    );
  }

  return (
    <Droppable droppableId="todo-list">
      {(provided) => (
        <div
          {...provided.droppableProps}
          ref={provided.innerRef}
          className="space-y-3"
        >
          {todos.map((todo, index) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              index={index}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
};
