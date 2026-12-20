import Avatar, { AVATAR_IDS } from './Avatar';
import './AvatarPicker.css';

function AvatarPicker({ value = 'avatar-1', onChange, size = 40 }) {
  const activeId = AVATAR_IDS.includes(value) ? value : 'avatar-1';

  return (
    <div className="avatar-picker-grid" role="group" aria-label="Choose your avatar">
      {AVATAR_IDS.map((avatarId, idx) => {
        const isSelected = activeId === avatarId;
        return (
          <button
            key={avatarId}
            type="button"
            className={`avatar-pick-btn${isSelected ? ' selected' : ''}`}
            aria-pressed={isSelected}
            aria-label={`Select avatar ${idx + 1}`}
            onClick={() => onChange(avatarId)}
          >
            <Avatar id={avatarId} size={size} />
            {isSelected && (
              <span className="avatar-pick-check" aria-hidden="true">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default AvatarPicker;
