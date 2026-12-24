import { useSelector } from 'react-redux';
import { Link } from 'react-router';
import logoFull from '../../assets/images/logo-full.svg';
import logoSmall from '../../assets/images/logo-small.svg';
import logoWide from '../../assets/images/logo-wide.svg';
import { ROUTES } from '../../constants/routes';
import { selectIsLoggedIn } from '../../redux/auth/selectors';
import styles from './logo.module.css';

const Logo = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <Link to={isLoggedIn ? ROUTES.DIARY : ROUTES.HOME} className={styles.logo}>
      <picture>
        <source media="(min-width: 1280px)" srcSet={logoFull} />
        <source media="(min-width: 768px)" srcSet={logoWide} />
        {/* On mobile a guest sees the icon only, because both links must fit beside it. */}
        <img src={isLoggedIn ? logoWide : logoSmall} alt="SlimMom" />
      </picture>
    </Link>
  );
};

export default Logo;
