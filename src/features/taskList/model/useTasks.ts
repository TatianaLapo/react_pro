import type { Task } from 'entities/task/model/types';
import { useCallback, useMemo, useState } from 'react';
import type { Filter } from 'shared/types';

function generateTasks(k: number): Task[] {
  const tasks: Task[] = [];

  for (let i = 1; i <= k; i++) {
    tasks.push({
      id: `task-${i}`,
      title: `Задача ${i}`,
      completed: i % 2 === 0,
    });
  }

  return tasks;
}

export function useTasks(): {
  tasks: Task[]; // отфильтрованные задачи
  filter: Filter; // текущий фильтр
  setFilter: (_f: Filter) => void; // смена фильтра
  removeTask: (_id: string) => void; // удаление задачи по ID
} {
  const [tasks, setTasks] = useState<Task[]>(() => generateTasks(100));
  const [filter, setFilter] = useState<Filter>('all');


  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'all':
        return tasks;
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'incomplete':
        return tasks.filter(task => !task.completed);
    }
  }, [filter, tasks]);

  const removeTask = useCallback((id: string) => {
    setTasks(tasks => {
      return tasks.filter(task => task.id !== id);
    });
  }, []);

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
  };
}
