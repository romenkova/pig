import React, { RefObject } from 'react';

const currencySigns: string[] = [
  '$',
  '€',
  '£',
  '¥',
  'CHF',
  'A$',
  'C$',
  'NZ$',
  'kr',
  '₽',
  '₹',
  '₩',
  '₺',
];

interface IProps {
  inputRef: RefObject<HTMLInputElement | null>;
}

export const CurrencySigns: React.FC<IProps> = ({ inputRef }) => {
  return (
    <div className="mt-2 text-sm w-full flex justify-between text-primary-400">
      {currencySigns.map((sign) => (
        <button
          key={sign}
          className="cursor-pointer px-1 hover:text-primary-800 transition-colors"
          type="button"
          onClick={() => {
            if (inputRef.current) inputRef.current.value = sign;
          }}
        >
          {sign}
        </button>
      ))}
    </div>
  );
};
