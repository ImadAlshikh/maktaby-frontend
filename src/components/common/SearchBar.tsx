import React, { useState } from "react";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onSearch?: (value: string) => void;
}

export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ placeholder = "ابحث...", className = "", onSearch }, ref) => {
    const [value, setValue] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const baseClasses =
      "w-full px-4 py-2.5 pl-10 pr-10 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all";
    const combinedClassName = className
      ? `${baseClasses} ${className}`
      : baseClasses;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setValue(newValue);
      onSearch?.(newValue);
    };

    const handleClear = () => {
      setValue("");
      onSearch?.("");
    };

    return (
      <div className='relative flex items-center group'>
        <input
          ref={ref}
          type='text'
          placeholder={placeholder}
          className={combinedClassName}
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {/* Search Icon - Left */}
        <svg
          className='absolute left-3 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors pointer-events-none'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
          />
        </svg>

        {/* Clear Button - Right */}
        {value && (
          <button
            onClick={handleClear}
            className='absolute right-3 text-gray-400 hover:text-gray-600 transition-colors p-1'
            type='button'
            title='مسح البحث'
          >
            <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 24 24'>
              <path
                d='M18 6L6 18M6 6l12 12'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
              />
            </svg>
          </button>
        )}
      </div>
    );
  },
);

SearchBar.displayName = "SearchBar";
