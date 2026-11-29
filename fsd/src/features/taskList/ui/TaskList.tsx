import React from 'react';
import { TaskCard, type Task } from "entities/task";
import styles from "./TaskList.module.css";
import { Button, FilterButton } from 'shared/ui';
import type { Filter } from 'shared/types';

type Props = {
    tasks: Task[],
    removeTask: (_id: string) => void,
    filter: Filter,
    setFilter:(_f: Filter) => void;
};

export function TaskList({ tasks, removeTask, filter, setFilter }: Props) {
    return (
      <div>
        <FilterButton selectedItems={filter} onApply={setFilter }/>
      <div className={styles.tasksList}>
        {tasks.map(task => (
            <div className={styles.tasks} key={task.id}>
          <TaskCard key={task.id} task={task} />
          <Button text="Удалить" click={()=> removeTask(task.id)}/></div>
        ))}
      </div>
      </div>
    );
}