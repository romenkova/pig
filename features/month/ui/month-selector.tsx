'use client';

import React from 'react';

import { Button, Select, Tooltip } from '@/ui/primitives';
import { ArrowLeft, ArrowRight, Undo2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatSlugToLabel, getMonthSlugs, routes } from '@/lib/utils';
import { useMonthSlug } from '@/hooks';
import Link from 'next/link';

export const MonthSelector: React.FC = () => {
  const { month: selectedMonth } = useMonthSlug();
  const router = useRouter();

  const months = getMonthSlugs();

  const stepMonth = (step: number) => {
    const index = months.findIndex((month) => month === selectedMonth);
    if (index === -1) return;

    const nextValue = months[index + step];
    if (nextValue) router.push(routes.month(nextValue));
  };

  return (
    <div className="flex items-center justify-center space-x-1">
      <Tooltip text="Previous month">
        <Button
          variant="ghost"
          Icon={ArrowLeft}
          size="sm"
          onClick={() => stepMonth(-1)}
        />
      </Tooltip>

      <div className="flex items-center space-x-1">
        <Select
          className="w-[170px]"
          onChangeValue={(value) => router.push(routes.month(value))}
          value={selectedMonth}
        >
          {months.map((month) => (
            <option key={month} value={month}>
              {formatSlugToLabel(month)}
            </option>
          ))}
        </Select>
        <Tooltip text="Go to current month">
          <Link href={routes.currentMonth()}>
            <Button variant="ghost" size="sm" Icon={Undo2} />
          </Link>
        </Tooltip>
      </div>
      <Tooltip text="Next month">
        <Button
          variant="ghost"
          Icon={ArrowRight}
          size="sm"
          onClick={() => stepMonth(1)}
        />
      </Tooltip>
    </div>
  );
};
