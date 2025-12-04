import React from 'react';
import { Items } from '../items/entrypoint-items';

interface IProps {
  month?: string;
}

export const Grid: React.FC<IProps> = ({ month }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full p-4 max-w-4xl sm:max-h-screen sm:overflow-y-auto">
      <div>
        <Items title="Income" type="income" month={month} />
      </div>
      <div className="space-y-6">
        <Items title="Expense" type="expense" month={month} />
        <Items title="Subscriptions" type="subscription" />
      </div>
    </div>
  );
};
