'use client';

import { Button } from '@/ui/primitives';
import { Moon, Sun } from 'lucide-react';
import React, { useEffectEvent, useState } from 'react';
import { DARK_MODE_COOKIE_NAME } from './constants';

export const DarkModeSwitcher = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffectEvent(async () => {
    const cookie = await window.cookieStore.get(DARK_MODE_COOKIE_NAME);
    setIsDarkMode(cookie?.value === 'true');
  });

  const toggleDarkMode = async () => {
    const cookie = await window.cookieStore.get(DARK_MODE_COOKIE_NAME);

    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);

    await window.cookieStore.set({
      name: DARK_MODE_COOKIE_NAME,
      value: cookie?.value === 'true' ? 'false' : 'true',
      expires: nextYear.getTime(),
    });

    document.body.classList.toggle('dark');

    setIsDarkMode((prev) => !prev);
  };

  return (
    <Button
      onClick={toggleDarkMode}
      variant="ghost"
      Icon={isDarkMode ? Sun : Moon}
    />
  );
};
