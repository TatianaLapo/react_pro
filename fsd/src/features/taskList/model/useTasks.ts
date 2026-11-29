import type { Task } from 'entities/task/model/types';
import { useState } from 'react';
import type { Filter } from 'shared/types';

const initialTasks: Task[] = [
  { id: 'task-1', title: 'Проект запускается без ошибок', completed: true },
  { id: 'task-2', title: 'Структура соответствует FSD', completed: true },
  { id: 'task-3', title: 'Настроены ESLint и Prettier', completed: true },
  { id: 'task-4', title: 'Типизация и структура ', completed: true },
  {
    id: 'task-5',
    title: 'Хук корректно реализует фильтрацию и удаление ',
    completed: true,
  },
  {
    id: 'task-6',
    title: 'Компонент TaskList правильно отображает отфильтрованные задачи',
    completed: false,
  },
  {
    id: 'task-7',
    title: 'Используется state-хук и проброс пропсов',
    completed: false,
  },
  {
    id: 'task-8',
    title: 'Страница и виджет работают корректно ',
    completed: false,
  },
];

export function useTasks(): {
  tasks: Task[]; // отфильтрованные задачи
  filter: Filter; // текущий фильтр
  setFilter: (_f: Filter) => void; // смена фильтра
  removeTask: (_id: string) => void; // удаление задачи по ID
} {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>('all');

  // Возвращаем текущее отфильтрованное множество задач
  const getFilteredTasks = () => {
    switch (filter) {
      case 'all':
        return tasks;
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'incomplete':
        return tasks.filter(task => !task.completed);
    }
  };

  const removeTask = (id: string) => {
    setTasks(tasks => {
      return tasks.filter(task => task.id !== id);
    });
  };

  return {
    tasks: getFilteredTasks(),
    filter,
    setFilter,
    removeTask: (id: string) => removeTask(id),
  };
}
