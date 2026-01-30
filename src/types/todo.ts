export type Priority = 'High' | 'Medium' | 'Low';

export interface Todo {
  id: string;
  text: string;
  isCompleted: boolean;
  priority: Priority;
  createdAt: number;
}

export type FilterStatus = 'All' | 'Active' | 'Completed';
