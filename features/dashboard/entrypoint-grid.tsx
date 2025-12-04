import React from 'react';
import { Items } from '../items/entrypoint-items';

interface IProps {
  month?: string;
}

export const Grid: React.FC<IProps> = ({ month }) => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 w-full p-4 sm:max-h-screen sm:overflow-y-auto">
      <div>
        <Items title="Income" type="income" month={month} />
      </div>
      <div>
        <Items title="Expense" type="expense" month={month} />
      </div>
      <div>
        <Items title="Subscriptions" type="subscription" />
      </div>
    </div>
  );
};
