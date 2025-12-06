'use client';

import { Drawer } from '@/ui/primitives';
import React from 'react';
import { LogOutButton } from './ui/log-out-button';
import { useSearchParam } from '@/hooks/use-search-param';
import { SearchParamsKey } from '@/lib/utils';
import { PrefsForm } from './form-prefs';

export const SettingsView: React.FC = () => {
  const { remove, get } = useSearchParam(SearchParamsKey.settings);
  const isOpen = get() === 'true';

  return (
    <Drawer isOpen={isOpen} onOpenChange={(value) => !value && remove()}>
      <PrefsForm />
      <LogOutButton />
    </Drawer>
  );
};
