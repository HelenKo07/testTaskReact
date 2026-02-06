import React, { useEffect, useState } from "react";
import styles from "./Toast.module.css";
import { CloseIcon, CheckCircleIcon, ErrorCircleIcon, WarningIcon, InfoCircleIcon } from "../icons";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  closable?: boolean;
  onClose?: () => void;
  className?: string;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  duration = 3000,
  closable = true,
  onClose,
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const handleClose = React.useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, 300); 
  }, [onClose]);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, handleClose]);

  if (!isVisible) {
    return null;
  }

  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircleIcon />;
      case "error":
        return <ErrorCircleIcon />;
      case "warning":
        return <WarningIcon />;
      case "info":
      default:
        return <InfoCircleIcon />;
    }
  };

  return (
    <div
      className={`${styles.toast} ${styles[type]} ${isExiting ? styles.exit : ""} ${className}`}
      role="alert"
      aria-live="polite"
    >
      <div className={styles.iconWrapper}>{getIcon()}</div>
      <span className={styles.message}>{message}</span>
      {closable && (
        <button
          className={styles.closeButton}
          onClick={handleClose}
          aria-label="Close notification"
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
};

export interface ToastContainerProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  children: React.ReactNode;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  position = "bottom-right",
  children,
}) => {
  return (
    <div className={`${styles.toastContainer} ${styles[position]}`}>
      {children}
    </div>
  );
};
