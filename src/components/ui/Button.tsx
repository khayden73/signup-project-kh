import styles from "./Button.module.css";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

function Icon(props: ButtonProps) {
  const { className, children } = props;
  return (
    <Button {...props} className={`${styles.icon} ${className}`}>
      {children}
    </Button>
  );
}

function Primary(props: ButtonProps) {
  const { className, children } = props;
  return (
    <Button {...props} className={`${styles.primary} ${className}`}>
      {children}
    </Button>
  );
}

function Button({
  children,
  onClick,
  disabled,
  ariaLabel,
  className,
}: ButtonProps) {
  return (
    <button
      className={`${styles.buttonBase} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

Button.Icon = Icon;
Button.Primary = Primary;
export { Button };
