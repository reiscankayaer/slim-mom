import styles from './loader.module.css';

const Loader = () => (
  <div className={styles.wrapper} role="status" aria-label="Loading">
    <span className={styles.spinner} aria-hidden="true" />
  </div>
);

export default Loader;
