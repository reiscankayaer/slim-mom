import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import IconClose from '../../assets/icons/icon-close.svg?react';
import IconMenu from '../../assets/icons/icon-menu.svg?react';
import { selectIsLoggedIn } from '../../redux/auth/selectors';
import Logo from '../logo/logo';
import Navigation from '../navigation/navigation';
import UserInfo from '../user-info/user-info';
import styles from './header.module.css';

const MENU_ID = 'main-menu';

const Header = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const { key: locationKey } = useLocation();
  const toggleRef = useRef(null);
  // The menu belongs to the visit it was opened on, so every navigation closes it.
  const [openedOn, setOpenedOn] = useState(null);
  const isMenuOpen = isLoggedIn && openedOn === locationKey;

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = ({ key }) => {
      if (key !== 'Escape') return;
      setOpenedOn(null);
      toggleRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className={`${styles.header} ${isLoggedIn ? styles.withUser : ''}`}>
      <div className={styles.container}>
        <Logo />
        {isLoggedIn && (
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls={MENU_ID}
            onClick={() => setOpenedOn(isMenuOpen ? null : locationKey)}
          >
            {isMenuOpen ? <IconClose /> : <IconMenu />}
          </button>
        )}
        <Navigation id={MENU_ID} isMenuOpen={isMenuOpen} />
        <UserInfo />
      </div>
    </header>
  );
};

export default Header;
