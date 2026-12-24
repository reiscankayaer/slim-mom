import { useSelector } from 'react-redux';
import { NavLink } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { selectIsLoggedIn } from '../../redux/auth/selectors';
import styles from './navigation.module.css';

const GUEST_LINKS = [
  { to: ROUTES.LOGIN, label: 'Log in' },
  { to: ROUTES.REGISTRATION, label: 'Registration' },
];

const USER_LINKS = [
  { to: ROUTES.DIARY, label: 'Diary' },
  { to: ROUTES.CALCULATOR, label: 'Calculator' },
];

// Guest links are always visible. Below 1280px the user links open as a full-screen menu.
const Navigation = ({ id, isMenuOpen }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const links = isLoggedIn ? USER_LINKS : GUEST_LINKS;
  const menuClass = isLoggedIn ? `${styles.menu} ${isMenuOpen ? styles.open : ''}` : '';

  return (
    <nav id={id} className={`${styles.navigation} ${menuClass}`} aria-label="Main">
      <ul className={styles.list}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
