import React from 'react';
import styles from './Button.module.css';

type Props = {
  text: string;
  click: () => void;
};

export const Button = ({ text, click }: Props) => {
  return (
    <button className={styles.button} onClick={click}>
      {text}
    </button>
  );
};
