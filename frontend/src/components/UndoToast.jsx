import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './UndoToast.css';

function UndoToast({
  visible,
  onUndo,
  durationMs = 5000,
  message = 'Post deleted',
  isError = false,
  toastKey = 0,
  onPause,
  onResume,
}) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setPaused(false);
  }, [visible, toastKey]);

  const handlePause = () => {
    if (!visible || isError) return;
    setPaused(true);
    onPause?.();
  };

  const handleResume = () => {
    if (!visible || isError) return;
    setPaused(false);
    onResume?.();
  };

  return createPortal(
    <div
      className={`undo-toast${visible ? ' show' : ''}${isError ? ' error' : ''}`}
      role="status"
      aria-live="polite"
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onFocus={handlePause}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          handleResume();
        }
      }}
    >
      <span className="undo-toast-ico" aria-hidden="true">
        {isError ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#E5484D"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5" />
            <circle cx="12" cy="16.5" r=".75" fill="#E5484D" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0F6B5C"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </span>

      <span className="undo-toast-msg">{message}</span>

      {!isError && onUndo && (
        <button className="undo-toast-btn" type="button" onClick={onUndo}>
          Undo
        </button>
      )}

      {visible && (
        <div
          key={toastKey}
          className={`undo-toast-bar${paused ? ' paused' : ''}`}
          style={{ animationDuration: `${durationMs}ms` }}
        />
      )}
    </div>,
    document.body
  );
}

export default UndoToast;
