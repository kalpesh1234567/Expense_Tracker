import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

export const NotificationToast = ({ message, type = 'success', title, onClose, duration = 4000 }) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const defaultTitle = type === 'success' ? 'Success' : 'Error';

  return (
    <div className={`toast ${type}`} role="alert">
      {type === 'success' ? (
        <CheckCircle className="toast-icon success" />
      ) : (
        <AlertCircle className="toast-icon error" />
      )}
      <div className="toast-content">
        <div className="toast-title">{title || defaultTitle}</div>
        <div className="toast-msg">{message}</div>
      </div>
      <button className="toast-close" onClick={onClose} aria-label="Close notification">
        <X size={16} />
      </button>
    </div>
  );
};

export const NotificationContainer = ({ notifications, removeNotification }) => {
  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="toast-container">
      {notifications.map((notif) => (
        <NotificationToast
          key={notif.id}
          type={notif.type}
          title={notif.title}
          message={notif.message}
          onClose={() => removeNotification(notif.id)}
        />
      ))}
    </div>
  );
};
