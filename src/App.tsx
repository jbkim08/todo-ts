import { useState, useEffect, useMemo } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import type { Todo, Priority, FilterStatus } from './types/todo';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState<FilterStatus>('All');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (text: string, priority: Priority) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      isCompleted: false,
      priority,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const handleUpdateTodo = (id: string, text: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    // Mapping filtered indexes back to main todos array
    const newTodos = [...todos];
    const movedItemId = filteredTodos[result.source.index].id;
    const targetItemId = filteredTodos[result.destination.index].id;
    
    const sourceIndex = newTodos.findIndex(t => t.id === movedItemId);
    const destinationIndex = newTodos.findIndex(t => t.id === targetItemId);

    const [reorderedItem] = newTodos.splice(sourceIndex, 1);
    newTodos.splice(destinationIndex, 0, reorderedItem);

    setTodos(newTodos);
  };

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'Active':
        return todos.filter((todo) => !todo.isCompleted);
      case 'Completed':
        return todos.filter((todo) => todo.isCompleted);
      default:
        return todos;
    }
  }, [todos, filter]);

  const completedCount = todos.filter(t => t.isCompleted).length;
  const activeCount = todos.length - completedCount;

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
            Advanced Todo App 🚀
          </h1>
          <p className="text-gray-500">
            할 일을 효율적으로 관리하세요.
          </p>
        </header>

        <TodoInput onAdd={handleAddTodo} />

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="border-b border-gray-100 bg-white">
            <nav className="flex items-center" aria-label="Tabs">
              {(['All', 'Active', 'Completed'] as FilterStatus[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`
                    flex-1 py-4 px-4 text-center font-medium text-sm transition-colors duration-200 border-b-2
                    ${
                      filter === tab
                        ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  {tab === 'All' && '전체'}
                  {tab === 'Active' && '진행 중'}
                  {tab === 'Completed' && '완료됨'}
                  <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${filter === tab ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                    {tab === 'All' ? todos.length : tab === 'Active' ? activeCount : completedCount}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6 bg-white min-h-[300px]">
            <DragDropContext onDragEnd={handleDragEnd}>
              <TodoList
                todos={filteredTodos}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
                onUpdate={handleUpdateTodo}
              />
            </DragDropContext>
          </div>
        </div>
        
        <footer className="mt-8 text-center text-gray-400 text-sm">
          Challenge by Antigravity
        </footer>
      </div>
    </div>
  );
}

export default App;
