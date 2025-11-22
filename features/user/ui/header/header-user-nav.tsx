import { routes } from '@/lib/utils';
import { Button, Tooltip } from '@/ui';
import { Calendar } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export const HeaderUserNav: React.FC = () => {
  return (
    <div className="flex">
      <Link href={routes.currentMonth()}>
        <Tooltip text="Current month">
          <Button variant="ghost" Icon={Calendar} />
        </Tooltip>
      </Link>
    </div>
  );
};
