import './Modal.scss'
import type {ModalProps} from "./types.ts";
import {createPortal} from "react-dom";
import {useEffect} from "react";

const Modal = ({isOpen, children, onClose}: ModalProps) => {
  const modalRoot = document.getElementById("modal-root")!;

  // закрытие по Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) =>{
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  // отмена скролла страницы
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
  }, [isOpen]);

  if (!isOpen) return null

  return createPortal(
    <div
      className='modal-overlay'
      onClick={() => onClose()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-content"
      >
        {children}
        <button onClick={onClose}>fdsfs</button>
      </div>
    </div>,
    modalRoot
  )
}

export default Modal