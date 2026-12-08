import { TaskList, useTasks } from 'features/taskList';

export function TaskWidget() {
  const { tasks, removeTask, filter, setFilter, isLoading } = useTasks();

  return (
    <div>
      {isLoading ? (
        <p>Tasks are loading...</p>
      ) : (
        <TaskList
          tasks={tasks}
          removeTask={removeTask}
          filter={filter}
          setFilter={setFilter}
        />
      )}
    </div>
  );
}
