import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import api from '../api';
import AvatarPicker from './AvatarPicker';
import './AvatarModal.css';

function AvatarModal({ open, currentAvatar, onCancel, onSaved }) {
  const [selected, setSelected] = useState(currentAvatar || 'avatar-1');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setSelected(currentAvatar || 'avatar-1');
      setError('');
    }
  }, [open, currentAvatar]);

  useEffect(() => {
    if (!open) return undefined;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.documentElement.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !saving) {
        e.preventDefault();
        onCancel();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [open, saving, onCancel]);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const res = await api.patch('/api/auth/avatar', { avatar: selected });
      const updatedAvatar = res.data?.avatar || res.data?.user?.avatar || selected;
      localStorage.setItem('avatar', updatedAvatar);
      onSaved(updatedAvatar);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update avatar');
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <div
      className={`av-overlay${open ? ' open' : ''}`}
      aria-hidden={!open}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget && !saving) {
          onCancel();
        }
      }}
    >
      <div
        className="av-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="avModalTitle"
      >
        <h2 className="av-modal-title" id="avModalTitle">
          Choose your avatar
        </h2>

        <AvatarPicker value={selected} onChange={setSelected} size={52} />

        {error && <p className="av-modal-error">{error}</p>}

        <div className="av-modal-actions">
          <button
            className="av-btn av-btn-cancel"
            type="button"
            disabled={saving}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="av-btn av-btn-save"
            type="button"
            disabled={saving}
            onClick={handleSave}
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default AvatarModal;
