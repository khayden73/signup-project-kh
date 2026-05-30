import type { SlotData, SlotGroupData } from "@/types.ts";
import { SlotAction } from "@/components/SignupSheet/Slot/SlotAction.tsx";
import styles from "./Slot.module.css";
import { useSignUpSheet } from "@/components/SignupSheet/useSignupSheet.ts";
import { ParticipantBadge } from "@/components/SignupSheet/ParticipantBadge/ParticipantBadge.tsx";

interface SlotProps {
  slotId: SlotData["id"];
  groupId: SlotGroupData["id"];
}

function Slot({ slotId, groupId }: SlotProps) {
  const { getSlot } = useSignUpSheet();
  const slot = getSlot(slotId, groupId);

  return (
    <div className={styles.slotContainer}>
      {!slot ? (
        <p>error</p>
      ) : (
        <>
          <header className={styles.slotHeader}>
            <h3>{slot.label}</h3>
            <SlotAction slotId={slotId} groupId={groupId} />
          </header>

          <section className={styles.participantList}>
            {slot.participants.map((participant, index) => (
              <ParticipantBadge key={index} participant={participant} />
            ))}
          </section>
        </>
      )}
    </div>
  );
}

export { Slot };
