import type { SlotData, SlotGroupData } from "@/types.ts";
import { SlotAction } from "@/components/SignupSheet/SlotAction.tsx";
import styles from "./Slot.module.css";
import { useSignUpSheet } from "@/components/SignupSheet/useSignupSheet.ts";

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
          <h3>{slot.label}</h3>

          <ul>
            {slot.participants.map((participant, index) => (
              <li key={index}>{participant}</li>
            ))}
          </ul>
          <SlotAction slotId={slotId} groupId={groupId} />
        </>
      )}
    </div>
  );
}

export { Slot };
