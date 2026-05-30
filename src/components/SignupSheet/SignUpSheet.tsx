import { SlotGroup } from "./SlotGroup/SlotGroup.tsx";
import { Slot } from "./Slot/Slot.tsx";
import { Header } from "./Header/Header.tsx";
import type {
  CurrentUserData,
  SignupSheetCallback,
  SignUpSheetData,
  SignUpSheetState,
  SlotData,
  SlotGroupData,
} from "@/types.ts";
import { type ReactNode, useReducer } from "react";
import { signUpSheetReducer } from "@/components/SignupSheet/SignupSheetReducer.ts";
import { SignUpSheetContext } from "@/components/SignupSheet/SignupSheetContext.ts";
import styles from "./SignUpSheet.module.css";

interface SignUpSheetProps {
  children: ReactNode;
  data: SignUpSheetData;
  currentUser: CurrentUserData;
  onSignUp?: SignupSheetCallback;
  onCancel?: SignupSheetCallback;
}

function SignUpSheet({
  children,
  data,
  currentUser,
  onSignUp,
  onCancel,
}: SignUpSheetProps) {
  // note: changes to initialState require a full browser reload
  // HMR will not reinitialize useReducer on hot update
  const initialState: SignUpSheetState = {
    slotGroups: data.slotGroups,
    title: data.title,
    description: data.description,
  };

  const [state, dispatch] = useReducer(signUpSheetReducer, initialState);

  const getGroup = (groupId: SlotGroupData["id"]) => {
    return state.slotGroups.find((group) => group.id === groupId);
  };

  const getSlot = (slotId: SlotData["id"], groupId: SlotGroupData["id"]) => {
    const group = getGroup(groupId);
    return group?.slots.find((slot: SlotData) => slot.id === slotId);
  };

  return (
    <SignUpSheetContext.Provider
      value={{
        state,
        currentUser,
        dispatch,
        getGroup,
        getSlot,
        onSignUp,
        onCancel,
      }}
    >
      <div className={styles.signupSheetContainer}>{children}</div>
    </SignUpSheetContext.Provider>
  );
}

SignUpSheet.SlotGroup = SlotGroup;
SignUpSheet.Slot = Slot;
SignUpSheet.Header = Header;

export { SignUpSheet };
