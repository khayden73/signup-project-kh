import type { SlotData, SlotGroupData } from "@/types.ts";
import { Button } from "@/components/ui/Button.tsx";
import { useSignUpSheet } from "@/components/SignupSheet/useSignupSheet.ts";

interface SlotActionProps {
  slotId: SlotData["id"];
  groupId: SlotGroupData["id"];
}

const actions = {
  SIGN_UP: {
    buttonText: "Sign up",
    ariaLabel: "Sign up for this slot",
  },
  CANCEL: {
    buttonText: "Cancel",
    ariaLabel: "Cancel your sign up for this slot",
  },
};

function SlotAction({ slotId, groupId }: SlotActionProps) {
  const { getSlot, currentUser, dispatch } = useSignUpSheet();
  const slot = getSlot(slotId, groupId);

  if (!slot) return null;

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
    <>
      <Button.Primary
        onClick={handleClick}
        disabled={isFull && !isSignedUp}
        ariaLabel={
          isSignedUp ? actions.CANCEL.ariaLabel : actions.SIGN_UP.ariaLabel
        }
      >
        {isSignedUp ? actions.CANCEL.buttonText : actions.SIGN_UP.buttonText}
      </Button.Primary>
    </>
  );
}

export { SlotAction };
