import React from "react";

interface SecondaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  onClick?: () => void;
}

export const SecondaryButton = React.forwardRef<
  HTMLButtonElement,
  SecondaryButtonProps
>(({ text, onClick, className = "", children, ...props }, ref) => {
  const baseClasses =
    "px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-all";
  const combinedClassName = className
    ? `${baseClasses} ${className}`
    : baseClasses;

  const buttonContent = children || text;

  return (
    <button
      ref={ref}
      type='button'
      className={combinedClassName}
      onClick={onClick}
      {...props}
    >
      {buttonContent}
    </button>
  );
});

SecondaryButton.displayName = "SecondaryButton";
