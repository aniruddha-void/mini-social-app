import { useCallback, useEffect, useRef, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import UndoToast from '../components/UndoToast';
import AvatarModal from '../components/AvatarModal';
import usePendingDelete from '../hooks/usePendingDelete';
import './Feed.css';

function getStoredUser() {
  const token = localStorage.getItem('token');
  if (!token) return null;
  return {
    token,
    username: localStorage.getItem('username') || '',
    name: localStorage.getItem('name') || '',
    avatar: localStorage.getItem('avatar') || 'avatar-1',
  };
}

function Feed() {
  const [user, setUser] = useState(getStoredUser);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [modalCtx, setModalCtx] = useState(null);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [postPhases, setPostPhases] = useState({});
  const [entryDelays, setEntryDelays] = useState({});
  const [likeError, setLikeError] = useState({ visible: false, toastKey: 0 });
  const hasLoadedOnceRef = useRef(false);
  const animTimersRef = useRef({});
  const likeErrorTimerRef = useRef(null);

  const clearPostAnimTimers = useCallback((postId) => {
    const timers = animTimersRef.current[postId];
    if (timers) {
      timers.forEach((t) => clearTimeout(t));
      delete animTimersRef.current[postId];
    }
  }, []);

  const handleRestorePost = useCallback(
    (restoredPost, originalIndex) => {
      const id = restoredPost._id;
      clearPostAnimTimers(id);

      setPosts((prev) => {
        if (prev.some((p) => p._id === id)) return prev;
        const next = [...prev];
        const insertAt = Math.min(Math.max(0, originalIndex), next.length);
        next.splice(insertAt, 0, restoredPost);
        return next;
      });

      setPostPhases((prev) => ({
        ...prev,
        [id]: { phase: 'restoring' },
      }));

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doneTimer = setTimeout(() => {
        setPostPhases((prev) => {
          if (!prev[id] || prev[id].phase !== 'restoring') return prev;
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }, reduced ? 160 : 340);

      animTimersRef.current[id] = [doneTimer];
    },
    [clearPostAnimTimers]
  );

  const {
    schedule,
    activateToast,
    undo,
    pause,
    resume,
    toastState,
  } = usePendingDelete({
    onRestore: handleRestorePost,
  });

  const fetchPosts = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await api.get('/api/posts');
      const data = res.data;
      setPosts(data);

      if (!hasLoadedOnceRef.current) {
        hasLoadedOnceRef.current = true;
        const delays = {};
        data.forEach((p, idx) => {
          delays[p._id] = idx < 6 ? idx * 50 : 0;
        });
        setEntryDelays(delays);
        setTimeout(() => {
          setEntryDelays({});
        }, 800);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    return () => {
      Object.values(animTimersRef.current).forEach((list) =>
        list.forEach((t) => clearTimeout(t))
      );
      animTimersRef.current = {};
      if (likeErrorTimerRef.current) {
        clearTimeout(likeErrorTimerRef.current);
      }
    };
  }, []);

  const handlePostLikesChange = useCallback((postId, nextLikes) => {
    setPosts((prev) =>
      prev.map((post) => (post._id === postId ? { ...post, likes: nextLikes } : post))
    );
  }, []);

  const handleLikeError = useCallback(() => {
    if (likeErrorTimerRef.current) {
      clearTimeout(likeErrorTimerRef.current);
    }
    setLikeError((prev) => ({
      visible: true,
      toastKey: prev.toastKey + 1,
    }));
    likeErrorTimerRef.current = setTimeout(() => {
      setLikeError((prev) => ({ ...prev, visible: false }));
    }, 3500);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('name');
    localStorage.removeItem('avatar');
    setUser(null);
    setAvatarModalOpen(false);
  };

  const handleAvatarUpdated = (newAvatar) => {
    const myUsername = user?.username;
    setUser((prev) => (prev ? { ...prev, avatar: newAvatar } : prev));
    if (myUsername) {
      setPosts((prev) =>
        prev.map((post) => {
          const updatedComments = (post.comments || []).map((c) =>
            c.username === myUsername ? { ...c, avatar: newAvatar } : c
          );
          if (post.username === myUsername) {
            return { ...post, avatar: newAvatar, comments: updatedComments };
          }
          return { ...post, comments: updatedComments };
        })
      );
    }
    setAvatarModalOpen(false);
  };

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
    setPostPhases((prev) => ({
      ...prev,
      [newPost._id]: { phase: 'created' },
    }));

    const timer = setTimeout(() => {
      setPostPhases((prev) => {
        if (!prev[newPost._id] || prev[newPost._id].phase !== 'created') return prev;
        const next = { ...prev };
        delete next[newPost._id];
        return next;
      });
    }, 1250);

    animTimersRef.current[newPost._id] = [timer];
  };

  const handleEntryDone = useCallback((postId) => {
    setEntryDelays((prev) => {
      if (prev[postId] === undefined) return prev;
      const next = { ...prev };
      delete next[postId];
      return next;
    });
  }, []);

  const handlePostUpdated = (updatedPost) => {
    setPosts((prev) =>
      prev.map((post) => (post._id === updatedPost._id ? updatedPost : post))
    );
  };

  const handleDeleteRequest = (post, triggerEl, cardEl) => {
    setModalCtx({ post, triggerEl, cardEl });
  };

  const handleModalCancel = useCallback(() => {
    const triggerEl = modalCtx?.triggerEl;
    setModalCtx(null);
    if (triggerEl) {
      requestAnimationFrame(() => {
        triggerEl.focus({ preventScroll: true });
      });
    }
  }, [modalCtx]);

  const finalizePostExit = useCallback(
    (postId) => {
      clearPostAnimTimers(postId);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
      setPostPhases((prev) => {
        if (!prev[postId]) return prev;
        const next = { ...prev };
        delete next[postId];
        return next;
      });
    },
    [clearPostAnimTimers]
  );

  const handleModalConfirm = () => {
    if (!modalCtx) return;
    const { post, triggerEl, cardEl } = modalCtx;
    setModalCtx(null);

    const postId = post._id;
    const originalIndex = posts.findIndex((p) => p._id === postId);

    setEntryDelays((prev) => {
      if (prev[postId] === undefined) return prev;
      const next = { ...prev };
      delete next[postId];
      return next;
    });

    // Finalize any older post still mid-exit so it isn't left stranded
    Object.keys(postPhases).forEach((otherId) => {
      if (otherId !== postId && postPhases[otherId]?.phase !== 'restoring') {
        finalizePostExit(otherId);
      }
    });

    let dx = 0;
    let dy = 0;
    if (cardEl && triggerEl) {
      const c = cardEl.getBoundingClientRect();
      const t = triggerEl.getBoundingClientRect();
      dx = t.left + t.width / 2 - (c.left + c.width / 2);
      dy = t.top + t.height / 2 - (c.top + c.height / 2);
    }

    schedule(post, originalIndex === -1 ? 0 : originalIndex, 5000, {
      showToast: false,
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startDelay = reduced ? 0 : 140;
    const toastDelay = reduced ? 0 : 220;
    const collapseDelay = reduced ? 150 : 270;
    const collapseDuration = reduced ? 20 : 260;

    const t1 = setTimeout(() => {
      setPostPhases((prev) => ({
        ...prev,
        [postId]: { phase: 'leaving', dx, dy },
      }));

      const t2 = setTimeout(() => {
        activateToast(postId, 5000);
      }, toastDelay);

      const t3 = setTimeout(() => {
        setPostPhases((prev) => ({
          ...prev,
          [postId]: { phase: 'collapsing', dx, dy },
        }));

        const t4 = setTimeout(() => {
          finalizePostExit(postId);
        }, collapseDuration);

        if (animTimersRef.current[postId]) {
          animTimersRef.current[postId].push(t4);
        }
      }, collapseDelay);

      animTimersRef.current[postId] = [t2, t3];
    }, startDelay);

    animTimersRef.current[postId] = [t1];
  };

  return (
    <div>
      <Navbar
        user={user}
        onLogout={handleLogout}
        onAvatarClick={() => setAvatarModalOpen(true)}
      />

      <main className="feed">
        <CreatePost user={user} onPostCreated={handlePostCreated} />

        {loading && (
          <div className="skeleton-list" aria-busy="true" aria-label="Loading posts">
            {[0, 1, 2].map((idx) => (
              <div className="card skeleton-card" key={idx}>
                <div className="sk-head">
                  <div className="sk-block sk-circle" />
                  <div className="sk-meta">
                    <div className="sk-block sk-name" />
                    <div className="sk-block sk-time" />
                  </div>
                </div>
                <div className="sk-body">
                  <div className="sk-block sk-line" />
                  <div className="sk-block sk-line sk-line--med" />
                  <div className="sk-block sk-line sk-line--short" />
                </div>
                <div className="sk-actions">
                  <div className="sk-block sk-pill" />
                  <div className="sk-block sk-pill" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="card feed-status">
            <p className="feed-error">Could not load posts. Try again.</p>
            <button className="btn-retry" type="button" onClick={fetchPosts}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="card feed-status">
            No posts yet. Be the first to post.
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="feed-list">
            {posts.map((post) => {
              const anim = postPhases[post._id];
              const phase = anim?.phase;
              const entryDelay = phase === 'created' ? undefined : entryDelays[post._id];
              const slotClass = `post-slot${
                phase === 'collapsing' ? ' post-slot--collapsing' : ''
              }${phase === 'restoring' ? ' post-slot--restoring' : ''}`;

              return (
                <div
                  key={post._id}
                  className={slotClass}
                  onTransitionEnd={(e) => {
                    if (
                      phase === 'collapsing' &&
                      e.target === e.currentTarget &&
                      e.propertyName === 'grid-template-rows'
                    ) {
                      finalizePostExit(post._id);
                    }
                  }}
                >
                  <div className="post-slot-inner">
                    <PostCard
                      post={post}
                      currentUser={user}
                      onPostUpdated={handlePostUpdated}
                      onLikesChange={handlePostLikesChange}
                      onLikeError={handleLikeError}
                      onDeleteRequest={handleDeleteRequest}
                      deletePhase={phase}
                      motionVars={anim}
                      entryDelay={entryDelay}
                      onEntryDone={handleEntryDone}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <DeleteConfirmModal
        open={Boolean(modalCtx)}
        onCancel={handleModalCancel}
        onConfirm={handleModalConfirm}
      />

      <AvatarModal
        open={avatarModalOpen}
        currentAvatar={user?.avatar}
        onCancel={() => setAvatarModalOpen(false)}
        onSaved={handleAvatarUpdated}
      />

      <UndoToast
        visible={toastState.visible}
        onUndo={undo}
        durationMs={toastState.durationMs}
        message={toastState.message}
        isError={toastState.isError}
        toastKey={toastState.toastKey}
        onPause={pause}
        onResume={resume}
      />

      <UndoToast
        visible={likeError.visible}
        isError
        message="Could not update like. Try again."
        durationMs={3500}
        toastKey={likeError.toastKey}
      />
    </div>
  );
}

export default Feed;
