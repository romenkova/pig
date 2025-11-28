import React from 'react';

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
  onChange?: (value: string) => void;
}

export const CurrencySigns: React.FC<IProps> = ({ onChange }) => {
  return (
    <div className="mt-2 text-sm w-full flex justify-between text-primary-400">
      {currencySigns.map((sign) => (
        <button
          key={sign}
          className="cursor-pointer px-1 hover:text-primary-800 transition-colors"
          type="button"
          onClick={() => onChange?.(sign)}
        >
          {sign}
        </button>
      ))}
    </div>
  );
};
