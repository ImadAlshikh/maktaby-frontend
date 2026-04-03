import React from "react";

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isPending?: boolean;
  text?: string;
  pendingText?: string;
  onClick?: () => void;
}

export const PrimaryButton = React.forwardRef<
  HTMLButtonElement,
  PrimaryButtonProps
>(
  (
    {
      isPending = false,
      text,
      pendingText,
      className = "",
      disabled,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const baseClasses =
      "px-6 py-2.5 bg-primary text-white rounded-md hover:bg-primary-dark transition-all disabled:opacity-50";
    const combinedClassName = className
      ? `${baseClasses} ${className}`
      : baseClasses;

    const buttonContent =
      children || (isPending && pendingText ? pendingText : text);

    return (
      <button
        ref={ref}
        type='button'
        disabled={disabled || isPending}
        className={combinedClassName}
        onClick={onClick}
        {...props}
      >
        {buttonContent}
      </button>
    );
  },
);

PrimaryButton.displayName = "PrimaryButton";
