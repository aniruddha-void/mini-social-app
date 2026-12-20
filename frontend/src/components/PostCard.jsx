import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Avatar from './Avatar';
import './PostCard.css';

function timeAgo(dateString) {
  if (!dateString) return 'now';
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / 1000));
  if (seconds < 60) return 'now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo`;
  return `${Math.floor(months / 12)}y`;
}

function formatLikedBy(likes) {
  if (!likes || likes.length === 0) return '';
  const shown = likes.slice(0, 3).join(', ');
  const extra = likes.length - 3;
  return extra > 0 ? `Liked by ${shown} +${extra} more` : `Liked by ${shown}`;
}

function PostCard({
  post,
  currentUser,
  onPostUpdated,
  onLikesChange,
  onLikeError,
  onDeleteRequest,
  deletePhase,
  motionVars,
  entryDelay,
  onEntryDone,
}) {
  const navigate = useNavigate();
  const commentInputRef = useRef(null);

  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [ringActive, setRingActive] = useState(false);
  const [countBumpKey, setCountBumpKey] = useState(0);
  const [submittingComment, setSubmittingComment] = useState(false);

  const isLoggedIn = Boolean(currentUser?.token);
  const myUsername = currentUser?.username || '';
  const storedUsername = localStorage.getItem('username');
  const isOwner = Boolean(storedUsername && post.username === storedUsername);
  const likes = post.likes || [];
  const comments = post.comments || [];
  const isLiked = Boolean(myUsername && likes.includes(myUsername));

  const prevLikesRef = useRef(likes.length);
  const ringTimerRef = useRef(null);
  const likeInFlightRef = useRef(false);

  useEffect(() => {
    if (likes.length !== prevLikesRef.current) {
      prevLikesRef.current = likes.length;
      setCountBumpKey((k) => k + 1);
    }
  }, [likes.length]);

  useEffect(() => {
    return () => {
      if (ringTimerRef.current) clearTimeout(ringTimerRef.current);
    };
  }, []);

  const postInitial = post.username ? post.username.trim()[0].toUpperCase() : 'U';
  const myInitial = (currentUser?.name || currentUser?.username || 'U').trim()[0].toUpperCase();
  const likedByText = formatLikedBy(likes);

  const handleLikeClick = async () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    if (likeInFlightRef.current) {
      return;
    }

    const previousLikes = likes;
    const willLike = !isLiked;
    const nextLikes = willLike
      ? [...previousLikes, myUsername]
      : previousLikes.filter((u) => u !== myUsername);

    if (ringTimerRef.current) clearTimeout(ringTimerRef.current);
    if (willLike) {
      setRingActive(false);
      requestAnimationFrame(() => {
        setRingActive(true);
        ringTimerRef.current = setTimeout(() => {
          setRingActive(false);
        }, 340);
      });
    } else {
      setRingActive(false);
    }

    onLikesChange?.(post._id, nextLikes);
    likeInFlightRef.current = true;

    try {
      await api.put(`/api/posts/${post._id}/like`);
    } catch (err) {
      if (ringTimerRef.current) clearTimeout(ringTimerRef.current);
      setRingActive(false);
      onLikesChange?.(post._id, previousLikes);

      if (err.response?.status === 401) {
        navigate('/login');
      } else {
        onLikeError?.();
      }
    } finally {
      likeInFlightRef.current = false;
    }
  };

  const handleToggleComments = () => {
    const nextOpen = !commentsOpen;
    setCommentsOpen(nextOpen);
    if (nextOpen) {
      setTimeout(() => {
        commentInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    const trimmed = commentText.trim();
    if (!trimmed) return;

    setSubmittingComment(true);
    try {
      const res = await api.post(`/api/posts/${post._id}/comment`, {
        commentText: trimmed,
      });
      setCommentText('');
      onPostUpdated(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteClick = (e) => {
    const triggerEl = e.currentTarget;
    const cardEl = triggerEl.closest('.post');
    onDeleteRequest?.(post, triggerEl, cardEl);
  };

  const isLeaving = deletePhase === 'leaving' || deletePhase === 'collapsing';
  const isRestoring = deletePhase === 'restoring';
  const isCreated = deletePhase === 'created';
  const isEntering = !isCreated && !isLeaving && !isRestoring && entryDelay !== undefined;
  const cardClass = `card post${isEntering ? ' post--entering' : ''}${
    isCreated ? ' post--created' : ''
  }${isLeaving ? ' post--leaving' : ''}${isRestoring ? ' post--restoring' : ''}`;
  const cardStyle = {
    ...(motionVars ? { '--dx': `${motionVars.dx}px`, '--dy': `${motionVars.dy}px` } : {}),
    ...(isEntering && entryDelay > 0 ? { animationDelay: `${entryDelay}ms` } : {}),
  };

  return (
    <article
      className={cardClass}
      style={Object.keys(cardStyle).length > 0 ? cardStyle : undefined}
      onAnimationEnd={(e) => {
        if (
          isEntering &&
          e.target === e.currentTarget &&
          (e.animationName === 'postEntry' || e.animationName === 'postRestoreReduced')
        ) {
          onEntryDone?.(post._id);
        }
      }}
    >
      <div className="p-head">
        <Avatar id={post.avatar} size={40} />
        <div className="p-meta">
          <div className="p-name">{post.username}</div>
          <div className="p-sub">{timeAgo(post.createdAt)}</div>
        </div>
        {isOwner && (
          <button
            className="btn-delete"
            type="button"
            aria-label="Delete post"
            onClick={handleDeleteClick}
          >
            <svg viewBox="0 0 24 24">
              <path d="M3 6h18" />
              <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
          </button>
        )}
      </div>

      {post.text && <p className="p-text">{post.text}</p>}

      {post.image && (
        <div className="p-photo">
          <img src={post.image} alt="Post attachment" />
        </div>
      )}

      <div className="p-actions">
        <button
          className={`act like${isLiked ? ' liked' : ''}`}
          type="button"
          aria-pressed={isLiked}
          aria-label="Like"
          onClick={handleLikeClick}
        >
          <span className="like-heart-wrap">
            <svg viewBox="0 0 24 24">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
            {ringActive && <span className="like-ring" aria-hidden="true" />}
          </span>
          <span
            key={countBumpKey}
            className={`n${countBumpKey > 0 ? ' like-count--bump' : ''}`}
          >
            {likes.length}
          </span>
        </button>

        <button
          className={`act cmt${commentsOpen ? ' open' : ''}`}
          type="button"
          aria-expanded={commentsOpen}
          aria-label="Comments"
          onClick={handleToggleComments}
        >
          <svg viewBox="0 0 24 24">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span className="n">{comments.length}</span>
        </button>
      </div>

      {likedByText && <p className="liked-by">{likedByText}</p>}

      <div className={`cm-wrap${commentsOpen ? ' open' : ''}`}>
        <div className="cm-inner">
          <div className="cm-pad">
            <div className="cm-list">
              {comments.map((c, idx) => (
                <div className="cm" key={c._id || idx}>
                  <Avatar id={c.avatar} size={28} />
                  <div className="bubble">
                    <b>{c.username}</b>
                    <span>{c.commentText}</span>
                  </div>
                </div>
              ))}
            </div>

            <form className="cm-form" onSubmit={handleCommentSubmit} noValidate>
              {isLoggedIn ? (
                <Avatar id={currentUser?.avatar} size={28} />
              ) : (
                <div className="cm-av" aria-hidden="true">
                  {myInitial}
                </div>
              )}
              <label className="sr" htmlFor={`ci-${post._id}`}>
                Write a comment
              </label>
              <input
                ref={commentInputRef}
                className="cm-input"
                id={`ci-${post._id}`}
                type="text"
                placeholder="Write a comment..."
                autoComplete="off"
                value={commentText}
                onClick={() => {
                  if (!isLoggedIn) navigate('/login');
                }}
                onChange={(e) => {
                  if (!isLoggedIn) {
                    navigate('/login');
                    return;
                  }
                  setCommentText(e.target.value);
                }}
              />
              <button
                className="send"
                type="submit"
                aria-label="Send comment"
                disabled={submittingComment}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M22 2L11 13" />
                  <path d="M22 2l-7 20-4-9-9-4z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
