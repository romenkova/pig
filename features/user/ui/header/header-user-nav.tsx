import { routes } from '@/lib/utils';
import { Button, Tooltip } from '@/ui/primitives';
import { Calendar, Settings } from 'lucide-react';
import React from 'react';

export const HeaderUserNav: React.FC = () => {
  return (
    <div className="flex">
      <Tooltip text="Current month">
        <Button
          aria-label="Current month"
          href={routes.currentMonth()}
          variant="ghost"
          Icon={Calendar}
        />
      </Tooltip>
      <Tooltip text="Settings">
        <Button
          aria-label="Settings"
          href={routes.user()}
          variant="ghost"
          Icon={Settings}
        />
      </Tooltip>
    </div>
  );
};
