import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './DeleteConfirmModal.css';

function TrashIllustration({ stage3dRef }) {
  return (
    <div className="dc-art">
      <div className="dc-stage">
        <div className="dc-floor" />
        <div className="dc-stage-3d" ref={stage3dRef}>
          <div className="dc-mini-float">
            <div className="dc-mini-post">
              <div className="dc-mp-head">
                <i className="dc-mp-av" />
                <i className="dc-mp-line a" />
              </div>
              <i className="dc-mp-line b" />
              <i className="dc-mp-line c" />
              <svg className="dc-mp-heart" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.9a4.3 4.3 0 0 1 7.5 2.6c0 5.4-7.5 10-7.5 10z"
                  fill="#E5484D"
                />
              </svg>
            </div>
          </div>

          <svg className="dc-trash" viewBox="0 0 160 150" aria-hidden="true">
            <defs>
              <linearGradient id="dcBodyGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#F3F8F6" />
                <stop offset=".5" stopColor="#FFFFFF" />
                <stop offset="1" stopColor="#D3E2DD" />
              </linearGradient>
              <linearGradient id="dcInnerGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#073C33" />
                <stop offset="1" stopColor="#0A5448" />
              </linearGradient>
              <linearGradient id="dcLidGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#0F6B5C" />
                <stop offset="1" stopColor="#0A5448" />
              </linearGradient>
            </defs>

            <path
              d="M34 52 L45 126 Q46.5 137 58 137 H102 Q113.5 137 115 126 L126 52 Z"
              fill="url(#dcBodyGrad)"
              stroke="#D3E2DD"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <ellipse
              cx="80"
              cy="52"
              rx="46"
              ry="8.5"
              fill="url(#dcInnerGrad)"
              stroke="#D3E2DD"
              strokeWidth="1.5"
            />
            <g stroke="#CBDDD7" strokeWidth="4" strokeLinecap="round">
              <line x1="60" y1="68" x2="63" y2="122" />
              <line x1="80" y1="68" x2="80" y2="122" />
              <line x1="100" y1="68" x2="97" y2="122" />
            </g>
            <path d="M40.2 88 H119.8 L120.8 96 H39.2 Z" fill="#E5484D" opacity=".92" />

            <g className="dc-lid">
              <ellipse cx="80" cy="54" rx="49" ry="9.5" fill="#073C33" />
              <ellipse cx="80" cy="48.5" rx="49" ry="9.5" fill="url(#dcLidGrad)" />
              <ellipse
                cx="80"
                cy="48.5"
                rx="47"
                ry="8"
                fill="none"
                stroke="#fff"
                strokeOpacity=".16"
                strokeWidth="1"
              />
              <rect x="67" y="37" width="26" height="8" rx="4" fill="#0A5448" />
              <rect x="69" y="38" width="22" height="2" rx="1" fill="#fff" fillOpacity=".18" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirmModal({ open, onCancel, onConfirm }) {
  const modalRef = useRef(null);
  const stage3dRef = useRef(null);
  const cancelBtnRef = useRef(null);
  const deleteBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const rafId = requestAnimationFrame(() => {
      cancelBtnRef.current?.focus({ preventScroll: true });
    });

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.documentElement.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
        return;
      }

      if (e.key === 'Tab') {
        const items = [cancelBtnRef.current, deleteBtnRef.current].filter(Boolean);
        const idx = items.indexOf(document.activeElement);
        if (idx === -1) {
          e.preventDefault();
          items[0]?.focus();
        } else if (e.shiftKey && idx === 0) {
          e.preventDefault();
          items[items.length - 1]?.focus();
        } else if (!e.shiftKey && idx === items.length - 1) {
          e.preventDefault();
          items[0]?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      stage3dRef.current?.style.removeProperty('--rx');
      stage3dRef.current?.style.removeProperty('--ry');
    };
  }, [open, onCancel]);

  const handlePointerMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = modalRef.current?.getBoundingClientRect();
    const stage3d = stage3dRef.current;
    if (!rect || !stage3d) return;

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stage3d.style.setProperty('--ry', `${(-10 + x * 12).toFixed(2)}deg`);
    stage3d.style.setProperty('--rx', `${(6 - y * 9).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    stage3dRef.current?.style.removeProperty('--rx');
    stage3dRef.current?.style.removeProperty('--ry');
  };

  return createPortal(
    <div
      className={`dc-overlay${open ? ' open' : ''}`}
      aria-hidden={!open}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        ref={modalRef}
        className="dc-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dlgTitle"
        aria-describedby="dlgText"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <TrashIllustration stage3dRef={stage3dRef} />

        <div className="dc-body">
          <h2 className="dc-title" id="dlgTitle">
            Delete this post?
          </h2>
          <p className="dc-text" id="dlgText">
            This post will be removed from the feed. This cannot be undone.
          </p>
        </div>

        <div className="dc-actions">
          <button
            ref={cancelBtnRef}
            className="dc-btn dc-btn-cancel"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            ref={deleteBtnRef}
            className="dc-btn dc-btn-delete"
            type="button"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default DeleteConfirmModal;
