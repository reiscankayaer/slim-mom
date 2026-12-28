import IconClose from '../../assets/icons/icon-close.svg?react';
import styles from './diary-products-list-item.module.css';

const formatNumber = (value) => Number(value.toFixed(2));

const DiaryProductsListItem = ({ entry, deleting, onDelete }) => (
  <li className={styles.wrapper}>
    <span className={styles.name} title={entry.title}>
      {entry.title}
    </span>
    <span className={styles.number}>{formatNumber(entry.weight)} g</span>
    <span className={styles.number}>{formatNumber(entry.calories)} kcal</span>
    <button
      type="button"
      className={styles.remove}
      aria-label={`Delete ${entry.title}`}
      disabled={deleting}
      onClick={onDelete}
    >
      <IconClose aria-hidden="true" />
    </button>
  </li>
);

export default DiaryProductsListItem;
