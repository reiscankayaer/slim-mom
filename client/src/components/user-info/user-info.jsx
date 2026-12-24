import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logOut } from '../../redux/auth/operations';
import { selectUser } from '../../redux/auth/selectors';
import styles from './user-info.module.css';

const UserInfo = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!user) return null;

  // The store is cleared after this, and PrivateRoute then opens the login page.
  const handleExit = () => {
    setIsLoggingOut(true);
    dispatch(logOut());
  };

  return (
    <div className={styles.wrapper}>
      <span className={styles.name}>{user.name}</span>
      <button type="button" className={styles.exit} onClick={handleExit} disabled={isLoggingOut}>
        Exit
      </button>
    </div>
  );
};

export default UserInfo;
