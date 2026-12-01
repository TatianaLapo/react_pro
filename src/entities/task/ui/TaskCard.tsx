import type { Task } from '../model/types';
import styles from './TaskCard.module.css';

type Props = {
  task: Task;
};

export function TaskCard({ task }: Props) {
  return (
    <div className={styles.card}>
      <p>
        <b>{task.title}</b>
      </p>
      <label>
        Задача выполнена:{' '}
        <input
          type="checkbox"
          name="myCheckbox"
          checked={task.completed}
          readOnly={true}
        />
      </label>
    </div>
  );
}
