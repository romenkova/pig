import { routes } from '@/lib/utils';
import { Button } from '@/ui/primitives';
import { Calendar, Settings } from 'lucide-react';
import React from 'react';

export const HeaderUserNav: React.FC = () => {
  return (
    <div className="flex">
      <Button
        aria-label="Current month"
        href={routes.currentMonth()}
        variant="ghost"
        Icon={Calendar}
      />
      <Button
        aria-label="Settings"
        href={routes.settings()}
        variant="ghost"
        Icon={Settings}
      />
    </div>
  );
};
