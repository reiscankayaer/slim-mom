import Logo from '../logo/logo';
import Navigation from '../navigation/navigation';
import UserInfo from '../user-info/user-info';
import styles from './header.module.css';

// TODO L7
const Header = () => {
  return (
    <header className={styles.wrapper}>
      <Logo />
      <Navigation />
      <UserInfo />
    </header>
  );
};

export default Header;
