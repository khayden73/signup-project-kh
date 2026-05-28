export type ParticipantData = string;

export type SlotData = {
  id: string;
  label: string;
  capacity: number;
  participants: ParticipantData[];
};

export type SlotGroup = {
  id: string;
  label: string;
  slots: SlotData[];
};

export type SignUpSheetData = {
  title: string;
  description: string;
  slotGroups: SlotGroup[];
};

export type CurrentUserData = ParticipantData;

// Derived — useful for SlotAction and Slot rendering logic
export type SlotStatusOptions = "available" | "full" | "signed-up";

export type SlotActionOptions = "sign-up" | "sign-out" | "view-details";

export type Theme = "light" | "dark";
