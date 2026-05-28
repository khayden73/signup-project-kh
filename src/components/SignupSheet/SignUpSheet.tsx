import { SlotGroup } from "./SlotGroup";
import { Slot } from "./Slot";
import { Header } from "./Header";
import type { CurrentUserData, SignUpSheetData } from "@/types.ts";

interface SignUpSheetProps {
  children: React.ReactNode;
  data: SignUpSheetData;
  currentUser: CurrentUserData;
}

function SignUpSheet({ children, data, currentUser }: SignUpSheetProps) {
  return (
    <>
      <h1>SignUpSheet</h1>
      <pre>data: {JSON.stringify(data, null, 2)}</pre>
      <pre>currentUser: {JSON.stringify(currentUser)}</pre>
      {children}
    </>
  );
}

SignUpSheet.SlotGroup = SlotGroup;
SignUpSheet.Slot = Slot;
SignUpSheet.Header = Header;

export { SignUpSheet };
