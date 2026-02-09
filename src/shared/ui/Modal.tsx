import { createContext, type PropsWithChildren, type ReactNode } from 'react';
import style from '../../styles/Modal.module.css';
import { createPortal } from 'react-dom';

const ModalContext = createContext<{ onClose: () => void } | null>(null);

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, children }: PropsWithChildren<ModalProps>) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  return createPortal(
    <ModalContext.Provider value={{ onClose }}>
      <div className={style.modal_overlay} onClick={handleOverlayClick}>
        <div className={style.modal_content}>
          <button className={style.modal_close} onClick={onClose}>
            &times;
          </button>
          {children}
        </div>
      </div>
    </ModalContext.Provider>,
    document.body,
  );
};
export default Modal;

Modal.Header = ({ children }: { children: ReactNode }) => {
  return <div className={style.modal_header}>{children}</div>;
};

Modal.Body = ({ children }: { children: ReactNode }) => (
  <div className={style.modal_body}>{children}</div>
);

Modal.Footer = ({ children }: { children: ReactNode }) => (
  <div className={style.modal_footer}>{children}</div>
);
