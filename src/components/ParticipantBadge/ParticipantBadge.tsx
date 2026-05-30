import styles from "./ParticipantBadge.module.css";

interface ParticipantBadgeProps {
  participant: string;
}

function ParticipantBadge({ participant }: ParticipantBadgeProps) {
  return <span className={styles.participantBadge}>{participant}</span>;
}

export { ParticipantBadge };
