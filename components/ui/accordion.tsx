'use client';
import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { ReactNode, useState } from 'react';

interface IProps {
  title: ReactNode;
  children: ReactNode;
}

export const Accordion: React.FC<IProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-start justify-between cursor-pointer"
      >
        {title}
        {isOpen ? (
          <ChevronUp className="size-7" />
        ) : (
          <ChevronDown className="size-7" />
        )}
      </div>
      {isOpen && <div className="mt-4">{children}</div>}
    </div>
  );
};
