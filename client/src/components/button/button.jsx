import styles from './button.module.css';

// variant: 'primary' (orange) or 'outline' (white with orange border)
const Button = ({ variant = 'primary', type = 'button', children, ...props }) => {
  return (
    <button type={type} className={`${styles.button} ${styles[variant]}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
