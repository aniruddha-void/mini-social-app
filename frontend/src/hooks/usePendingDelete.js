import { useCallback, useEffect, useRef, useState } from 'react';
import api from '../api';

const DEFAULT_UNDO_MS = 5000;

function usePendingDelete({ onRestore, onCommitError } = {}) {
  const [toastState, setToastState] = useState({
    visible: false,
    isError: false,
    message: 'Post deleted',
    durationMs: DEFAULT_UNDO_MS,
    toastKey: 0,
  });

  const timerRef = useRef(null);
  const errorTimerRef = useRef(null);
  const pendingRef = useRef(null); // { post, originalIndex, remaining, deadline, started }
  const callbacksRef = useRef({ onRestore, onCommitError });

  useEffect(() => {
    callbacksRef.current = { onRestore, onCommitError };
  }, [onRestore, onCommitError]);

  const clearMainTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const clearErrorTimer = () => {
    if (errorTimerRef.current) {
      clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
  };

  const commitItem = useCallback(async (item, { keepToast = false } = {}) => {
    if (!item || item.finalized) return;
    item.finalized = true;
    clearMainTimer();

    if (pendingRef.current === item) {
      pendingRef.current = null;
    }
    if (!keepToast) {
      setToastState((prev) => ({ ...prev, visible: false }));
    }

    try {
      await api.delete(`/api/posts/${item.post._id}`);
    } catch {
      callbacksRef.current.onRestore?.(item.post, item.originalIndex);
      callbacksRef.current.onCommitError?.();
      clearErrorTimer();
      setToastState((prev) => ({
        visible: true,
        isError: true,
        message: 'Could not delete post. Try again.',
        durationMs: 4000,
        toastKey: prev.toastKey + 1,
      }));
      errorTimerRef.current = setTimeout(() => {
        setToastState((prev) =>
          prev.isError ? { ...prev, visible: false } : prev
        );
      }, 4000);
    }
  }, []);

  const startTimer = useCallback(
    (item, ms) => {
      clearMainTimer();
      item.remaining = ms;
      item.deadline = Date.now() + ms;
      timerRef.current = setTimeout(() => {
        commitItem(item);
      }, ms);
    },
    [commitItem]
  );

  const schedule = useCallback(
    (post, originalIndex, durationMs = DEFAULT_UNDO_MS, { showToast = true } = {}) => {
      clearErrorTimer();

      if (pendingRef.current) {
        commitItem(pendingRef.current, { keepToast: true });
      }

      const item = {
        post,
        originalIndex,
        remaining: durationMs,
        deadline: Date.now() + durationMs,
        finalized: false,
      };
      pendingRef.current = item;

      if (showToast) {
        startTimer(item, durationMs);
        setToastState((prev) => ({
          visible: true,
          isError: false,
          message: 'Post deleted',
          durationMs,
          toastKey: prev.toastKey + 1,
        }));
      }

      return item;
    },
    [commitItem, startTimer]
  );

  const activateToast = useCallback(
    (postId, durationMs = DEFAULT_UNDO_MS) => {
      const item = pendingRef.current;
      if (!item || item.finalized || item.post._id !== postId) return;
      startTimer(item, durationMs);
      setToastState((prev) => ({
        visible: true,
        isError: false,
        message: 'Post deleted',
        durationMs,
        toastKey: prev.toastKey + 1,
      }));
    },
    [startTimer]
  );

  const pause = useCallback(() => {
    const item = pendingRef.current;
    if (!item || item.finalized || !timerRef.current) return;
    clearMainTimer();
    item.remaining = Math.max(0, item.deadline - Date.now());
  }, []);

  const resume = useCallback(() => {
    const item = pendingRef.current;
    if (!item || item.finalized || timerRef.current) return;
    startTimer(item, item.remaining);
  }, [startTimer]);

  const undo = useCallback(() => {
    const item = pendingRef.current;
    if (!item || item.finalized) return null;
    item.finalized = true;
    clearMainTimer();
    pendingRef.current = null;
    setToastState((prev) => ({ ...prev, visible: false }));
    callbacksRef.current.onRestore?.(item.post, item.originalIndex);
    return item;
  }, []);

  const flush = useCallback(() => {
    const item = pendingRef.current;
    if (!item || item.finalized) return;
    item.finalized = true;
    clearMainTimer();
    pendingRef.current = null;

    const token = localStorage.getItem('token');
    const baseUrl = import.meta.env.VITE_API_URL || '';
    try {
      fetch(`${baseUrl}/api/posts/${item.post._id}`, {
        method: 'DELETE',
        keepalive: true,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
    } catch {
      // ignore keepalive failure during unload
    }
  }, []);

  useEffect(() => {
    const handlePageHide = () => {
      flush();
    };
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      window.removeEventListener('pagehide', handlePageHide);
      clearMainTimer();
      clearErrorTimer();
    };
  }, [flush]);

  return {
    schedule,
    activateToast,
    undo,
    flush,
    pause,
    resume,
    toastState,
    pendingRef,
  };
}

export default usePendingDelete;
