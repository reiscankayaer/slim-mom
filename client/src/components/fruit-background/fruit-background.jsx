import styles from './fruit-background.module.css';

// Fruit and leaves behind the main, login and registration pages. Hidden on mobile, as in the design.
const FruitBackground = () => <div className={styles.background} aria-hidden="true" />;

export default FruitBackground;
