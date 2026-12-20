import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Avatar from './Avatar';
import './CreatePost.css';

function CreatePost({ user, onPostCreated }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isLoggedIn = Boolean(user?.token);
  const displayName = user?.name || user?.username || '';
  const initial = displayName ? displayName.trim()[0].toUpperCase() : 'U';

  const requireLogin = () => {
    navigate('/login');
  };

  const handleInputClick = () => {
    if (!isLoggedIn) {
      requireLogin();
    }
  };

  const handleAddPhotoClick = () => {
    if (!isLoggedIn) {
      requireLogin();
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setImage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      requireLogin();
      return;
    }

    const trimmedText = text.trim();
    if (!trimmedText && !image) {
      setError('Post cannot be empty');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const res = await api.post('/api/posts', {
        text: trimmedText,
        image,
      });
      setText('');
      setImage('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      onPostCreated(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card" aria-label="Create post">
      <form onSubmit={handleSubmit}>
        <div className="cp-top">
          {isLoggedIn ? (
            <Avatar id={user?.avatar} size={44} />
          ) : (
            <div className="cp-av" aria-hidden="true">
              {initial}
            </div>
          )}
          <label className="sr" htmlFor="cpText">
            Write a post
          </label>
          <input
            className="cp-input"
            id="cpText"
            type="text"
            placeholder="What's on your mind?"
            autoComplete="off"
            value={text}
            onClick={handleInputClick}
            onChange={(e) => {
              if (!isLoggedIn) {
                requireLogin();
                return;
              }
              setText(e.target.value);
              if (error) setError('');
            }}
          />
        </div>

        {image && (
          <div className="preview">
            <img src={image} alt="Selected photo preview" />
            <button
              className="x-btn"
              type="button"
              aria-label="Remove photo"
              onClick={handleRemovePhoto}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        )}

        <input
          ref={fileInputRef}
          className="cp-file-hidden"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />

        <div className="cp-bottom">
          <button
            className="ghost"
            type="button"
            onClick={handleAddPhotoClick}
          >
            <svg viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <circle cx="9" cy="10" r="1.8" />
              <path d="M21 16l-5-5-8 9" />
            </svg>
            Add photo
          </button>
          <button className="btn-post" type="submit" disabled={loading}>
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>

        {error && <p className="cp-error">{error}</p>}
      </form>
    </section>
  );
}

export default CreatePost;
