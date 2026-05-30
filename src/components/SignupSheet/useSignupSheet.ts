import { useContext } from "react";
import { SignUpSheetContext } from "@/components/SignupSheet/SignupSheetContext.ts";

export function useSignUpSheet() {
  const context = useContext(SignUpSheetContext);
  if (!context) {
    throw new Error("useSignUpSheet must be used within SignUpSheet");
  }
  return context;
}
