import { forwardRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { setDate } from '../../redux/diary/slice';
import { selectDiaryDate } from '../../redux/diary/selectors';
import calendarIcon from '../../assets/icons/icon-calendar.svg';
import styles from './diary-date-calendar.module.css';

const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const CalendarButton = forwardRef(function CalendarButton(
  { onClick, onKeyDown, onFocus, onBlur, value, id },
  ref
) {
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      className={styles.trigger}
      aria-label={`Choose date, ${value}`}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <img src={calendarIcon} alt="" width="20" height="20" />
    </button>
  );
});

const DiaryDateCalendar = () => {
  const dispatch = useDispatch();
  const date = useSelector(selectDiaryDate);
  const dateKey = date || toDateKey(new Date());
  const selectedDate = new Date(`${dateKey}T00:00:00`);

  useEffect(() => {
    if (!date) dispatch(setDate(toDateKey(new Date())));
  }, [date, dispatch]);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>
        <time dateTime={dateKey}>{dateKey.split('-').reverse().join('.')}</time>
      </h1>

      <DatePicker
        selected={selectedDate}
        onChange={(nextDate) => {
          if (nextDate) dispatch(setDate(toDateKey(nextDate)));
        }}
        dateFormat="dd.MM.yyyy"
        calendarStartDay={1}
        customInput={<CalendarButton />}
        calendarClassName={styles.calendar}
        popperClassName={styles.popper}
        popperPlacement="bottom-start"
        showPopperArrow={false}
      />
    </div>
  );
};

export default DiaryDateCalendar;
