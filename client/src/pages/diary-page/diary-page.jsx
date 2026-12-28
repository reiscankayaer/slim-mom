import { useState } from 'react';
import DiaryDateCalendar from '../../components/diary-date-calendar/diary-date-calendar';
import DiaryAddProductForm from '../../components/diary-add-product-form/diary-add-product-form';
import DiaryProductsList from '../../components/diary-products-list/diary-products-list';
import RightSideBar from '../../components/right-side-bar/right-side-bar';
import IconPlus from '../../assets/icons/icon-plus.svg?react';
import IconBack from '../../assets/icons/icon-back.svg?react';
import styles from './diary-page.module.css';

const DiaryPage = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [formKey, setFormKey] = useState(0);
  return (
    <main className={`${styles.page} ${isAdding ? styles.adding : ''}`}>
      <section className={styles.content} aria-label="Food diary">
        <div className={styles.calendar}>
          <DiaryDateCalendar />
        </div>
        <div className={styles.addForm}>
          <button
            type="button"
            className={styles.back}
            aria-label="Back to diary"
            onClick={() => {
              setIsAdding(false);
              setFormKey((key) => key + 1);
            }}
          >
            <IconBack aria-hidden="true" />
          </button>
          <DiaryAddProductForm
            key={formKey}
            onAdded={() => setIsAdding(false)}
          />
        </div>
        <div className={styles.products}>
          <DiaryProductsList />
        </div>
        <button
          type="button"
          className={styles.openForm}
          aria-label="Open add product form"
          onClick={() => setIsAdding(true)}
        >
          <IconPlus aria-hidden="true" />
        </button>
      </section>
      <div className={styles.sidebar}>
        <RightSideBar />
      </div>
    </main>
  );
};

export default DiaryPage;
