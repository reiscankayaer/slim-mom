import DiaryProductsListItem from '../diary-products-list-item/diary-products-list-item';
import styles from './diary-products-list.module.css';

// TODO G8
const DiaryProductsList = () => {
  return (
    <ul className={styles.wrapper}>
      <DiaryProductsListItem />
    </ul>
  );
};

export default DiaryProductsList;
