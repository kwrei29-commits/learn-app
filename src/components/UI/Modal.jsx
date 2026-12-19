import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './Icon';
import './Modal.css';

export const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  title, 
  size = 'md',
  closeOnOverlay = true,
  showCloseButton = true,
  className = '' 
}) => {
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  const trapFocus = (e) => {
    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusableElements?.length) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  };

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement;
      document.body.style.overflow = 'hidden';
      modalRef.current?.focus();
      
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'Tab') trapFocus(e);
      };
      
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
        previousActiveElement.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalContent = (
    <div className="modal-overlay" onClick={closeOnOverlay ? onClose : undefined}>
      <div 
        ref={modalRef}
        className={`modal-container modal-${size} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        onClick={(e) => e.stopPropagation()}
        tabIndex="-1"
      >
        {(title || showCloseButton) && (
          <div className="modal-header">
            {title && <h2 id="modal-title" className="modal-title">{title}</h2>}
            {showCloseButton && (
              <button 
                className="modal-close"
                onClick={onClose}
                aria-label="Tutup modal"
              >
                <Icon name="close" size={18} />
              </button>
            )}
          </div>
        )}
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm,
  title = 'Konfirmasi',
  message,
  confirmText = 'Ya',
  cancelText = 'Batal',
  variant = 'danger',
  loading = false 
}) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
    <div className="confirm-modal">
      <p className="confirm-message">{message}</p>
      <div className="confirm-actions">
        <button 
          className="btn btn-secondary btn-md"
          onClick={onClose}
          disabled={loading}
        >
          {cancelText}
        </button>
        <button 
          className={`btn btn-${variant} btn-md`}
          onClick={onConfirm}
          disabled={loading}
        >
          {loading ? 'Memproses...' : confirmText}
        </button>
      </div>
    </div>
  </Modal>
);