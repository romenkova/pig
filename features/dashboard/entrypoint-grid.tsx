import React from 'react';
import { Items } from '../items/entrypoint-items';

interface IProps {
  month?: string;
}

export const Grid: React.FC<IProps> = ({ month }) => {
  return (
    <div className="space-y-4 xl:grid xl:grid-cols-3 gap-4 w-full p-4 sm:max-h-screen sm:overflow-y-auto pb-24 sm:pb-4">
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
