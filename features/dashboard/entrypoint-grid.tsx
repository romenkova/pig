import React from 'react';
import { Items } from '../items/entrypoint-items';

interface IProps {
  month?: string;
}

export const Grid: React.FC<IProps> = ({ month }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full p-4 max-w-4xl">
      <div>
        <Items
          description="Income items description"
          title="Income"
          type="income"
          month={month}
        />
      </div>
      <div className="space-y-6">
        <Items
          description="Expense items description"
          title="Expense"
          type="expense"
          month={month}
        />
        <Items
          description="Subscriptions items description"
          title="Subscriptions"
          type="expense"
          month={month}
        />
      </div>
    </div>
  );
};
