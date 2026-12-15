'use client';

import { useId, useState, type ReactNode } from 'react';
import Icon from '../ui/Icon';
import styles from './AnswerHint.module.css';

export default function AnswerHint({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={styles.hint}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(value => !value)}
      >
        Gợi ý đáp án
        <Icon name="chevron-down" size={15} />
      </button>
      <div id={id} hidden={!open} className={styles.content}>
        {open && children}
      </div>
    </div>
  );
}
