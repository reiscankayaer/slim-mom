import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { getDailyRate } from '../../redux/calories/operations';
import CalorieForm from '../calorie-form/calorie-form';
import DailyCalorieIntake from '../daily-calorie-intake/daily-calorie-intake';
import Modal from '../modal/modal';

const DailyCaloriesForm = () => {
  const dispatch = useDispatch();
  const [isResultOpen, setIsResultOpen] = useState(false);

  const handleSubmit = async formData => {
    await dispatch(getDailyRate(formData)).unwrap();
    setIsResultOpen(true);
  };

  return (
    <>
      <CalorieForm onSubmit={handleSubmit} />
      {isResultOpen && (
        <Modal label="Your daily calorie intake" onClose={() => setIsResultOpen(false)}>
          <DailyCalorieIntake />
        </Modal>
      )}
    </>
  );
};

export default DailyCaloriesForm;
