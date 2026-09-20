import { useEffect, useCallback, useRef, memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import PropTypes from 'prop-types';
import {
  selectStreakReward,
  dismissStreakReward,
  claimStreakReward,
} from '../../store/slices/playerSlice.js';
import styles from './StreakRewardToast.module.css';

const DISPLAY_DURATION_MS = 4000;

function StreakRewardToast({ suspended = false }) {
  const dispatch = useDispatch();
  const reward = useSelector(selectStreakReward);
  const rewardKey = reward
    ? `${reward.days}:${reward.xp}:${reward.dirhams}:${reward.message}`
    : null;
  const remainingMsRef = useRef(DISPLAY_DURATION_MS);

  const handleDismiss = useCallback(() => {
    dispatch(dismissStreakReward());
  }, [dispatch]);

  useEffect(() => {
    remainingMsRef.current = DISPLAY_DURATION_MS;
  }, [rewardKey]);

  useEffect(() => {
    // New rewards are already awarded atomically by updateStreak. This action
    // only migrates an older persisted pending reward that has no claimed flag.
    if (reward && reward.claimed !== true) {
      dispatch(claimStreakReward());
    }
  }, [reward, dispatch]);

  useEffect(() => {
    if (!rewardKey || suspended) return undefined;

    const startedAt = Date.now();
    const timer = setTimeout(() => {
      remainingMsRef.current = 0;
      handleDismiss();
    }, remainingMsRef.current);

    return () => {
      clearTimeout(timer);
      remainingMsRef.current = Math.max(
        0,
        remainingMsRef.current - (Date.now() - startedAt),
      );
    };
  }, [rewardKey, suspended, handleDismiss]);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toastVariants = {
    hidden: { opacity: 0, x: 100, scale: 0.9 },
    visible: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 50, scale: 0.95 },
  };

  const toastVariantsReduced = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const transition = reduceMotion
    ? { duration: 0.2 }
    : { duration: 0.4, ease: 'easeOut' };

  if (!reward || suspended) return null;

  return (
    <div className={styles.container}>
      <AnimatePresence mode="wait">
        <motion.div
          key={rewardKey}
          className={styles.toast}
          onClick={handleDismiss}
          variants={reduceMotion ? toastVariantsReduced : toastVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={transition}
          role="status"
          aria-live="polite"
        >
          <div className={styles.header}>
            <span className={styles.icon} aria-hidden="true">
              🔥
            </span>
            <div className={styles.content}>
              <div className={styles.title}>
                {reward.days}-Day Streak!
              </div>
              <div className={styles.message}>{reward.message}</div>
            </div>
          </div>

          <div className={styles.rewards}>
            {reward.xp > 0 && (
              <div className={styles.rewardItem}>
                <span className={styles.rewardLabel}>XP:</span>
                <span className={styles.rewardValue}>+{reward.xp}</span>
              </div>
            )}
            {reward.dirhams > 0 && (
              <div className={styles.rewardItem}>
                <span className={styles.rewardLabel}>Dirhams:</span>
                <span className={styles.rewardValue}>+{reward.dirhams}</span>
              </div>
            )}
            {reward.title && (
              <div className={styles.rewardItem}>
                <span className={styles.rewardLabel}>Title:</span>
                <span className={styles.rewardValue}>{reward.title}</span>
              </div>
            )}
          </div>

          {/* Progress bar */}
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ animationDuration: `${Math.max(remainingMsRef.current, 1)}ms` }}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

StreakRewardToast.propTypes = {
  suspended: PropTypes.bool,
};

export default memo(StreakRewardToast);
