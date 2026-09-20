import styles from './DialogueOverlay.module.css';

/**
 * DialoguePortrait
 * NPC portrait with name labels (English and Arabic)
 */
export default function DialoguePortrait({ npc }) {
  // Metadata uses asset ids such as `portrait-guide-amira`, while the authored
  // files are named `guide-amira.png`. Some older test/extension data already
  // includes the file extension, so preserve it when present.
  const portraitId = (npc.portrait || npc.id).replace(/^portrait-/, '');
  const portraitFile = portraitId.endsWith('.png') ? portraitId : `${portraitId}.png`;
  const portraitSrc = `/assets/portraits/${portraitFile}`;

  return (
    <div className={styles.portraitWrap}>
      <div className={styles.portrait}>
        <img
          src={portraitSrc}
          alt={npc.name}
          className={styles.portraitImg}
          draggable={false}
        />
      </div>
      <div className={styles.portraitName}>{npc.name}</div>
      <div className={styles.portraitNameArabic}>{npc.nameArabic}</div>
    </div>
  );
}
