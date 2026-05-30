export type ParticipantData = string;

export type SlotData = {
  id: string;
  label: string;
  capacity: number;
  participants: ParticipantData[];
};

export type SlotGroupData = {
  id: string;
  label: string;
  slots: SlotData[];
};

export type SignUpSheetData = {
  title: string;
  description: string;
  slotGroups: SlotGroupData[];
};

export type CurrentUserData = {
  name: string;
};

export type SignUpSheetState = Pick<
  SignUpSheetData,
  "title" | "description"
> & {
  slotGroups: SlotGroupData[];
};

export type SignupActions = "SIGN_UP" | "CANCEL";

export type SignUpSheetAction = {
  type: SignupActions;
  slotId: string;
  participantName: string;
};

// Derived — useful for SlotAction and Slot rendering logic
export type SlotStatusOptions = "available" | "full" | "signed-up";

export type SlotActionOptions = "sign-up" | "sign-out" | "view-details";

export type Theme = "light" | "dark";
