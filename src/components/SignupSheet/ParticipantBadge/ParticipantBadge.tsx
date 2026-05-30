import styles from "./ParticipantBadge.module.css";
import { currentUser } from "@/util/User.ts";

interface ParticipantBadgeProps {
  participant: string;
}

function ParticipantBadge({ participant }: ParticipantBadgeProps) {
  const cn = [styles.participantBadge];
  if (participant === currentUser.name) {
    cn.push(styles.currentUser);
  }
  return <span className={cn.join(" ")}>{participant}</span>;
}

export { ParticipantBadge };
