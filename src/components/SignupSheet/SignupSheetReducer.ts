import type { SignUpSheetAction, SignUpSheetState } from "@/types.ts";

export function signUpSheetReducer(
  state: SignUpSheetState,
  action: SignUpSheetAction,
): SignUpSheetState {
  switch (action.type) {
    case "SIGN_UP":
      return {
        ...state,
        slotGroups: state.slotGroups.map((group) => ({
          ...group,
          slots: group.slots.map((slot) =>
            slot.id === action.slotId
              ? {
                  ...slot,
                  participants: [...slot.participants, action.participantName],
                }
              : slot,
          ),
        })),
      };

    case "CANCEL":
      return {
        ...state,
        slotGroups: state.slotGroups.map((group) => ({
          ...group,
          slots: group.slots.map((slot) =>
            slot.id === action.slotId
              ? {
                  ...slot,
                  participants: slot.participants.filter(
                    (p) => p !== action.participantName,
                  ),
                }
              : slot,
          ),
        })),
      };

    default:
      return state;
  }
}
