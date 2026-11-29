import React from 'react';
import type { Filter } from 'shared/types';
import styles from './FilterButton.module.css';

type Props = {
  selectedItems: Filter;
  onApply: (_items: Filter) => void;
};

export function FilterButton({ selectedItems, onApply }: Props) {

  return (
    <select className={styles.select} 
      value={selectedItems}
      onChange={e => onApply(e.target.value as Filter)}
    >
      <option value="all">Все</option>
      <option value="completed">Выполненные</option>
      <option value="incomplete">Не выполненные</option>
    </select>
  );
}
