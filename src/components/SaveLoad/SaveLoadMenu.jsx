/**
 * SaveLoadMenu.jsx , 3-slot save/load UI
 *
 * Props:
 *   onClose        , called when the menu should be dismissed
 *   onLoad         , optional; receives the loaded slice data. Defaults to applySave, which puts
 *                    the save into the live store and restarts the game screen.
 *
 * The component reads slot metadata on mount and after every mutating action.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  saveToSlot,
  loadSlot,
  deleteSlot,
  getSlotMetadata,
  migrateState,
  buildBackup,
  readBackup,
} from '../../services/saveManager.js';
import { applySave } from '../../services/applySave.js';
import { store } from '../../store/store.js';
import styles from './SaveLoadMenu.module.css';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function formatTimestamp(ts) {
  if (!ts) return 'Not recorded';
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatZone(zone) {
  if (!zone) return 'Not recorded';
  return zone
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export default function SaveLoadMenu({ onClose, onLoad = applySave, headline = "Save / Load", introduction = null, children = null, panelClassName = "", readSlots = getSlotMetadata, saveSlot = saveToSlot, backupText = buildBackup, onExportCurrent = null, onExportSlot = null, allowDelete = true, showAllActions = false, maxFileBytes = 64 * 1024 * 1024 }) {
  const fileInput = useRef(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null); // slot number awaiting delete confirm
  const [confirmOverwrite, setConfirmOverwrite] = useState(null); // slot number awaiting overwrite confirm
  const [feedback, setFeedback] = useState(null); // { type: 'success'|'error', msg }
  const [busy, setBusy] = useState(false);

  // Reload slot metadata from localStorage
  const refreshSlots = useCallback(() => {
    setSlots(readSlots());
  }, [readSlots]);

  useEffect(() => {
    refreshSlots();
  }, [refreshSlots]);

  function showFeedback(type, msg) {
    setFeedback({ type, msg });
    
  }

  // ── Save ──────────────────────────────────────────────────────────────────
  async function handleSave(slotNumber) {
    if (busy) return;
    setBusy(true);
    try {
      await saveSlot(slotNumber, store);
      refreshSlots();
      showFeedback('success', `Saved to Slot ${slotNumber}`);
    } catch (err) {
      console.error('[SaveLoadMenu] save error', err);
      showFeedback('error', err.message || 'Save failed, storage may be full');
    } finally {
      setBusy(false);
    }
  }

  // ── Load ──────────────────────────────────────────────────────────────────
  async function handleLoad(slotNumber) {
    if (busy) return;
    setBusy(true);
    try {
      const raw = loadSlot(slotNumber);
      if (!raw) {
        showFeedback('error', 'Slot is empty');
        return;
      }
      showFeedback('success', `Loading Slot ${slotNumber}…`);
      await onLoad(migrateState(raw).data);
    } catch (err) {
      console.error('[SaveLoadMenu] load error', err);
      showFeedback('error', err.message || 'This save could not be loaded');
    } finally {
      setBusy(false);
    }
  }

  // ── Backup file ───────────────────────────────────────────────────────────
  function handleBackup() {
    try {
      if (onExportCurrent) { onExportCurrent(); showFeedback("success", "Backup download started. Keep the file outside your browser."); return; }
      const state = store.getState();
      const blob = new Blob([backupText(state)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const name = (state.player?.name || 'player').replace(/[^\p{L}\p{N}_-]+/gu, '-');
      a.href = url;
      a.download = `gogo-arabic-${name}-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showFeedback('success', 'Backup file saved');
    } catch (err) {
      console.error('[SaveLoadMenu] backup error', err);
      showFeedback('error', err.message || 'Backup failed');
    }
  }

  async function handleRestore(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || busy) return;
    setBusy(true);
    try {
      if (file.size > maxFileBytes) throw new Error("This backup is too large to load safely.");
      const save = readBackup(await file.text());
      showFeedback('success', `Restoring ${save.playerName || 'your game'}…`);
      await onLoad(save.data);
    } catch (err) {
      showFeedback('error', err.message || 'This file could not be restored');
    } finally {
      setBusy(false);
    }
  }

  // ── Overwrite confirmation ────────────────────────────────────────────────
  function requestOverwrite(slotNumber) {
    setConfirmOverwrite(slotNumber);
  }

  async function confirmOverwriteSlot() {
    if (confirmOverwrite === null) return;
    const slot = confirmOverwrite;
    setConfirmOverwrite(null);
    await handleSave(slot);
  }

  function cancelOverwrite() {
    setConfirmOverwrite(null);
  }

  // ── Delete ────────────────────────────────────────────────────────────────
  function requestDelete(slotNumber) {
    setConfirmDelete(slotNumber);
  }

  function confirmDeleteSlot() {
    if (confirmDelete === null) return;
    deleteSlot(confirmDelete);
    refreshSlots();
    if (selectedSlot === confirmDelete) setSelectedSlot(null);
    setConfirmDelete(null);
    showFeedback('success', `Slot ${confirmDelete} deleted`);
  }

  function cancelDelete() {
    setConfirmDelete(null);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={headline}>
      <div className={styles.panel + " " + panelClassName}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>{headline}</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close menu">
            Close
          </button>
        </div>

        {introduction}
        {/* Feedback banner */}
        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`} role="status">
            {feedback.msg}
          </div>
        )}

        {/* Slot list */}
        <ul className={styles.slotList} role="list">
          {slots.map((slot) => {
            const isSelected = showAllActions || selectedSlot === slot.slot;
            return (
              <li
                key={slot.slot}
                className={`${styles.slotItem} ${isSelected ? styles.slotSelected : ''} ${slot.empty ? styles.slotEmpty : ''}`}
                onClick={() => setSelectedSlot(slot.slot)}
                role={showAllActions ? undefined : "option"}
                aria-selected={showAllActions ? undefined : isSelected}
                tabIndex={showAllActions ? undefined : 0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedSlot(slot.slot)}
              >
                {/* Slot label */}
                <div className={styles.slotLabel}>Slot {slot.slot}</div>

                {/* Slot info */}
                <div className={styles.slotInfo}>
                  {slot.empty ? (
                    <span className={styles.emptyText}>Empty slot</span>
                  ) : (
                    <>
                      <span className={styles.playerName}>{slot.playerName || 'Unknown'}</span>
                      <div className={styles.slotMeta}>
                        <span>Lv {slot.playerLevel}</span>
                        <span className={styles.metaDivider}>·</span>
                        <span>{formatZone(slot.currentZone)}</span>
                      </div>
                      <span className={styles.timestamp}>{formatTimestamp(slot.timestamp)}</span>
                    </>
                  )}
                </div>

                {slot.error && <p role="status">{slot.error} The original record is kept.</p>}
                {onExportSlot && !slot.empty && <button className={styles.btnLoad} disabled={busy} onClick={(event)=>{event.stopPropagation();try{onExportSlot(slot.slot);showFeedback('success','Saved-record download started.');}catch(error){showFeedback('error',error.message||'This record could not be downloaded.');}}}>Download slot record</button>}
                {/* Slot actions (shown when selected) */}
                {isSelected && (
                  <div className={styles.slotActions}>
                    <button
                      className={styles.btnSave}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!slot.empty) {
                          requestOverwrite(slot.slot);
                        } else {
                          handleSave(slot.slot);
                        }
                      }}
                      disabled={busy}
                    >
                      {slot.empty ? 'Save Here' : 'Overwrite'}
                    </button>
                    {!slot.empty && (
                      <button
                        className={styles.btnLoad}
                        onClick={(e) => { e.stopPropagation(); handleLoad(slot.slot); }}
                        disabled={busy}
                      >
                        Load
                      </button>
                    )}
                    {allowDelete && !slot.empty && (
                      <button
                        className={styles.btnDelete}
                        onClick={(e) => { e.stopPropagation(); requestDelete(slot.slot); }}
                        disabled={busy}
                        aria-label={`Delete save in slot ${slot.slot}`}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Backup file: moves a game to another browser or computer */}
        <div className={styles.backupRow}>
          <button className={styles.btnLoad} onClick={handleBackup} disabled={busy}>
            Back up to a file
          </button>
          <button className={styles.btnLoad} onClick={() => fileInput.current?.click()} disabled={busy}>
            Restore from a file
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            onChange={handleRestore}
            hidden
            aria-label="Choose a backup file to restore"
          />
        </div>

        {children}
        {/* Overwrite confirmation dialog */}
        {confirmOverwrite !== null && (
          <div className={styles.confirmOverlay} role="alertdialog" aria-modal="true">
            <div className={styles.confirmBox}>
              <p className={styles.confirmMsg}>
                Overwrite Slot {confirmOverwrite}?<br />
                <span className={styles.confirmSub}>Your previous save will be lost.</span>
              </p>
              <div className={styles.confirmActions}>
                <button className={styles.btnSave} onClick={confirmOverwriteSlot} disabled={busy}>
                  Yes, Overwrite
                </button>
                <button className={styles.btnCancel} onClick={cancelOverwrite}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete confirmation dialog */}
        {confirmDelete !== null && (
          <div className={styles.confirmOverlay} role="alertdialog" aria-modal="true">
            <div className={styles.confirmBox}>
              <p className={styles.confirmMsg}>
                Delete Slot {confirmDelete}?<br />
                <span className={styles.confirmSub}>This cannot be undone.</span>
              </p>
              <div className={styles.confirmActions}>
                <button className={styles.btnDeleteConfirm} onClick={confirmDeleteSlot}>
                  Yes, Delete
                </button>
                <button className={styles.btnCancel} onClick={cancelDelete}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
