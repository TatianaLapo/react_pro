import { useGetTasksQuery } from 'entities/task';
import type { Task } from 'entities/task/model/types';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Filter } from 'shared/types';

export function useTasks(): {
  tasks: Task[]; // отфильтрованные задачи
  filter: Filter; // текущий фильтр
  setFilter: (_f: Filter) => void; // смена фильтра
  removeTask: (_id: number) => void; // удаление задачи по ID
  isLoading: boolean; //статус загрузки
} {
  const { data = [], isLoading } = useGetTasksQuery();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    //Добавлено условие чтобы избежать бесконечного цикла
    if (tasks.length === 0 && data.length > 0) {
      //eslint-disable-next-line react-hooks/set-state-in-effect -- Импорт снимка RTK в локальный слой
      setTasks(data);
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps -- исключаем tasks.length из условия проверки
  }, [data]);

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

  const removeTask = useCallback((id: number) => {
    setTasks(tasks => {
      return tasks.filter(task => task.id !== id);
    });
  }, []);

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
    isLoading,
  };
}
