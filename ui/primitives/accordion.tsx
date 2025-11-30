'use client';
import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { ReactNode, useId, useState } from 'react';

interface IProps {
  title: ReactNode;
  children: ReactNode;
}

export const Accordion: React.FC<IProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();

  const toggle = () => setIsOpen((prev) => !prev);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        className="flex items-start justify-between cursor-pointer"
      >
        {title}
        {isOpen ? (
          <ChevronUp className="size-7" aria-hidden="true" />
        ) : (
          <ChevronDown className="size-7" aria-hidden="true" />
        )}
      </div>
      <div
        id={contentId}
        role="region"
        hidden={!isOpen}
        className={isOpen ? 'mt-4' : undefined}
      >
        {isOpen && children}
      </div>
    </div>
  );
};
