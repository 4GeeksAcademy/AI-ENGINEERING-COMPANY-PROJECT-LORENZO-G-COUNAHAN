import React from 'react';
import './ErrorMessage.css';

/**
 * Error/Warning message component.
 *
 * @param {String} message - Message text to display
 * @param {String} type - Type: 'error' or 'warning'
 * @param {Function} onDismiss - Callback when user clicks X button
 */
const ErrorMessage = ({ message, type = 'error', onDismiss }) => {
  if (!message) return null;

  return (
    <div className={`error-message error-${type}`}>
      <div className="message-content">
        {type === 'error' ? (
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        ) : (
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2L15.09 8.26H22L17.55 12.59L19.64 18.74L12 14.41L4.36 18.74L6.45 12.59L2 8.26H8.91L12 2Z" />
          </svg>
        )}
        <span>{message}</span>
      </div>
      <button
        className="dismiss-btn"
        onClick={onDismiss}
        aria-label="Cerrar mensaje"
      >
        ×
      </button>
    </div>
  );
};

export default ErrorMessage;
