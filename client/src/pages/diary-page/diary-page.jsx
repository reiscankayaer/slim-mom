import DiaryDateCalendar from '../../components/diary-date-calendar/diary-date-calendar';
import DiaryAddProductForm from '../../components/diary-add-product-form/diary-add-product-form';
import DiaryProductsList from '../../components/diary-products-list/diary-products-list';
import RightSideBar from '../../components/right-side-bar/right-side-bar';
import styles from './diary-page.module.css';

const DiaryPage = () => {
  return (
    <main className={styles.page}>
      <h1>Diary</h1>
      <DiaryDateCalendar />
      <DiaryAddProductForm />
      <DiaryProductsList />
      <RightSideBar />
    </main>
  );
};

export default DiaryPage;
