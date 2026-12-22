import { Link } from 'react-router';
import styles from './button.module.css';

// variant: 'primary' (orange) or 'outline' (white with orange border)
// to: renders a link that looks like a button, for example to={ROUTES.LOGIN}
const Button = ({ variant = 'primary', type = 'button', to, children, ...props }) => {
  const className = `${styles.button} ${styles[variant]}`;

  if (to) {
    return (
      <Link to={to} className={className} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  );
};

export default Button;
