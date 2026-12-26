import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import IconClose from '../../assets/icons/icon-close.svg?react';
import styles from './modal.module.css';

// Usage: {isOpen && <Modal label="Daily calorie intake" onClose={close}>...</Modal>}
const Modal = ({ label, onClose, children }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const root = document.getElementById('root');
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    // The page behind the modal can not be scrolled, clicked or reached with Tab.
    document.body.style.overflow = 'hidden';
    if (root) root.inert = true;
    dialogRef.current.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (root) root.inert = false;
      previousFocus?.focus();
    };
  }, []);

  const handleBackdropMouseDown = event => {
    if (event.target !== event.currentTarget) return;
    // Without this the browser moves focus to the body after the modal closes.
    event.preventDefault();
    onClose();
  };

  return createPortal(
    <div className={styles.backdrop} data-testid="modal-backdrop" onMouseDown={handleBackdropMouseDown}>
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
          <IconClose width={20} height={20} aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
