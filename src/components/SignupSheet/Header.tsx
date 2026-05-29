import { useSignUpSheet } from "@/components/SignupSheet/useSignupSheet.ts";

function Header() {
  const {
    state: { title, description },
  } = useSignUpSheet();
  return (
    <header>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

export { Header };
