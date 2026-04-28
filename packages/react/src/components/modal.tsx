import { forwardRef, useImperativeHandle, useState, useRef, type ReactNode } from 'react';

export interface ModalProps {
  open?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  backdrop?: 'transparent' | 'dimmed' | 'opaque';
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  children?: ReactNode;
  className?: string;
  onClose?: () => void;
}

export interface ModalRef {
  open: () => void;
  close: () => void;
}

export const HephModal = forwardRef<ModalRef, ModalProps>(
  ({ open = false, size = 'md', backdrop = 'dimmed', closeOnBackdrop = true, closeOnEscape = true, showCloseButton = true, children, onClose, className = '' }, ref) => {
    const [isOpen, setIsOpen] = useState(open);
    const modalRef = useRef<any>(null);

    useImperativeHandle(ref, () => ({
      open: () => setIsOpen(true),
      close: () => {
        setIsOpen(false);
        onClose?.();
      },
    }));

    const handleClose = () => {
      setIsOpen(false);
      onClose?.();
    };

    return (
      <heph-modal
        ref={modalRef}
        open={isOpen}
        size={size}
        backdrop={backdrop}
        closeOnBackdrop={closeOnBackdrop}
        closeOnEscape={closeOnEscape}
        showCloseButton={showCloseButton}
        className={className}
        onHeptModalClose={handleClose}
      >
        {children}
      </heph-modal>
    );
  }
);

HephModal.displayName = 'HephModal';

export interface ModalHeaderProps {
  children?: ReactNode;
  className?: string;
}

export const HephModalHeader = ({ children, className = '' }: ModalHeaderProps) => {
  return (
    <div slot="header" className={className}>
      {children}
    </div>
  );
};

HephModalHeader.displayName = 'HephModalHeader';

export interface ModalFooterProps {
  children?: ReactNode;
  className?: string;
}

export const HephModalFooter = ({ children, className = '' }: ModalFooterProps) => {
  return (
    <div slot="footer" className={className}>
      {children}
    </div>
  );
};

HephModalFooter.displayName = 'HephModalFooter';