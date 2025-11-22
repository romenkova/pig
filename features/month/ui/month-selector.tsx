'use client';

import React from 'react';

import { Select } from '@/ui';

export const MonthSelector: React.FC = () => {
  return (
    <div className="my-4">
      <div className="w-[200px]">
        <Select label="Month" value="November 2025">
          <option>November 2025</option>
        </Select>
      </div>
    </div>
  );
};
