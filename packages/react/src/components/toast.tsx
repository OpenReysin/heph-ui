import { forwardRef, useImperativeHandle, useRef } from 'react';

export interface ToastItem {
  title: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
}

export interface ToastProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  className?: string;
}

export interface ToastRef {
  show: (item: ToastItem) => void;
  info: (title: string, description?: string) => void;
  success: (title: string, description?: string) => void;
  warning: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  dismiss: (id: string) => void;
}

export const HephToast = forwardRef<ToastRef, ToastProps>(
  ({ position = 'bottom-right', className = '' }, ref) => {
    const toastRef = useRef<any>(null);

    useImperativeHandle(ref, () => ({
      show: (item: ToastItem) => toastRef.current?.show(item),
      info: (title: string, description?: string) => toastRef.current?.info(title, description),
      success: (title: string, description?: string) => toastRef.current?.success(title, description),
      warning: (title: string, description?: string) => toastRef.current?.warning(title, description),
      error: (title: string, description?: string) => toastRef.current?.error(title, description),
      dismiss: (id: string) => toastRef.current?.dismiss(id),
    }));

    return (
      <heph-toast
        ref={toastRef}
        position={position}
        className={className}
      />
    );
  }
);

HephToast.displayName = 'HephToast';