"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      {/* Tinted backdrop */}
      <div
        className='absolute inset-0'
        style={{
          background: "rgba(3, 22, 54, 0.6)",
          backdropFilter: "blur(4px)",
        }}
        onClick={onClose}
      />

      {/* Glassmorphism panel */}
      <div
        className='relative w-full max-w-lg flex flex-col'
        style={{
          background: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: "var(--radius-2xl)",
          boxShadow: "var(--shadow-lg)",
          maxHeight: "90vh",
          fontFamily: "var(--font-body)",
        }}
      >
        {/* Header */}
        <div
          className='flex items-center justify-between'
          style={{ padding: "1.5rem 1.75rem 1.25rem" }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.375rem",
              color: "var(--primary)",
              fontWeight: 700,
              margin: 0,
            }}
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className='flex items-center justify-center w-8 h-8 transition-colors'
            style={{
              borderRadius: "var(--radius-md)",
              color: "var(--primary-variant)",
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background =
                "var(--surface-container-low)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <svg
              className='w-5 h-5'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>
        </div>

        {/* Subtle tonal separator */}
        <div
          style={{
            height: "1px",
            background: "var(--surface-container-high)",
            margin: "0 1.75rem",
          }}
        />

        {/* Body */}
        <div
          className='overflow-y-auto'
          style={{ padding: "1.5rem 1.75rem 2rem" }}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
