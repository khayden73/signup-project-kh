import { createContext } from "react";
import type { Dispatch } from "react";
import type {
  SignUpSheetState,
  SignUpSheetAction,
  CurrentUserData,
  SlotGroupData,
  SlotData,
  SignupSheetCallback,
} from "@/types";

export type SignUpSheetContextValue = {
  state: SignUpSheetState;
  currentUser: CurrentUserData;
  dispatch: Dispatch<SignUpSheetAction>;
  getGroup: (groupId: SlotGroupData["id"]) => SlotGroupData | undefined;
  getSlot: (
    slotId: SlotData["id"],
    groupId: SlotGroupData["id"],
  ) => SlotData | undefined;
  onSignUp?: SignupSheetCallback;
  onCancel?: SignupSheetCallback;
};

export const SignUpSheetContext = createContext<SignUpSheetContextValue | null>(
  null,
);
