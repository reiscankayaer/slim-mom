import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Modal from './modal';

const Page = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open</button>
      {isOpen && (
        <Modal label="Example" onClose={() => setIsOpen(false)}>
          <p>Content</p>
        </Modal>
      )}
    </>
  );
};

const openModal = () => {
  render(<Page />);
  const openButton = screen.getByRole('button', { name: 'Open' });
  openButton.focus();
  fireEvent.click(openButton);
  return openButton;
};

const expectClosed = () => expect(screen.queryByRole('dialog')).toBeNull();

test('moves focus into the modal and back to the button', () => {
  const openButton = openModal();
  expect(document.activeElement).toBe(screen.getByRole('dialog', { name: 'Example' }));
  expect(document.body.style.overflow).toBe('hidden');

  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expectClosed();
  expect(document.activeElement).toBe(openButton);
  expect(document.body.style.overflow).toBe('');
});

test('closes with Escape', () => {
  openModal();
  fireEvent.keyDown(document, { key: 'Escape' });
  expectClosed();
});

test('closes on the backdrop but not on the content', () => {
  openModal();
  fireEvent.mouseDown(screen.getByText('Content'));
  expect(screen.getByRole('dialog')).toBeTruthy();

  fireEvent.mouseDown(screen.getByTestId('modal-backdrop'));
  expectClosed();
});
