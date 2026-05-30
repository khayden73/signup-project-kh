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

export type Theme = "light" | "dark";

export type SignupSheetCallback = (
  slotId: string,
  participantName: string,
) => void;
