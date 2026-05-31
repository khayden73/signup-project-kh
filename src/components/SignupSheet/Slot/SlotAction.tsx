import type { SlotData, SlotGroupData } from "@/types.ts";
import { Button } from "@/components/ui/Button.tsx";
import { useSignUpSheet } from "@/components/SignupSheet/useSignupSheet.ts";
import styles from "./SlotAction.module.css";
import { pluralize } from "@/util/pluralize.ts";

interface SlotActionProps {
  slotId: SlotData["id"];
  groupId: SlotGroupData["id"];
}

const actions = {
  SIGN_UP: {
    buttonText: "Sign up",
    ariaLabel: "Sign up for %label%",
  },
  CANCEL: {
    buttonText: "Cancel",
    ariaLabel: "Cancel your sign up for %label%",
  },
};

function getAriaLabel(message: string, label: string) {
  return message.replace("%label%", label);
}

function SlotAction({ slotId, groupId }: SlotActionProps) {
  const { getSlot, currentUser, dispatch } = useSignUpSheet();
  const slot = getSlot(slotId, groupId);
  const remainingSpots =
    (slot && slot.capacity - slot.participants.length) || 0;

  if (!slot) {
    return null;
  }

  const isSignedUp = slot?.participants.includes(currentUser.name);
  const isFull = slot?.participants.length >= slot?.capacity;
  const handleClick = () => {
    if (isSignedUp) {
      dispatch({
        type: "CANCEL",
        slotId: slot.id,
        participantName: currentUser.name,
      });
      return;
    }
    dispatch({
      type: "SIGN_UP",
      slotId: slot.id,
      participantName: currentUser.name,
    });
  };
  return (
    <div className={styles.slotActionContainer}>
      {remainingSpots > 0 ? (
        <span className={styles.spotsCount}>
          {remainingSpots} {pluralize("spot", remainingSpots)} remaining out of{" "}
          {slot.capacity}
        </span>
      ) : (
        <span className={`${styles.spotsCount} ${styles.full}`}>
          no spots left
        </span>
      )}
      <Button.Primary
        className={`${styles.slotActionCta} ${isSignedUp && styles.cancel}`}
        onClick={handleClick}
        disabled={isFull && !isSignedUp}
        ariaLabel={
          isSignedUp
            ? getAriaLabel(actions.CANCEL.ariaLabel, slot.label)
            : getAriaLabel(actions.SIGN_UP.ariaLabel, slot.label)
        }
      >
        {isSignedUp ? actions.CANCEL.buttonText : actions.SIGN_UP.buttonText}
      </Button.Primary>
    </div>
  );
}

export { SlotAction };
