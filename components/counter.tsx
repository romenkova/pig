'use client';

import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function Counter() {
  const [counter, setCounter] = useState(1);

  return (
    <Button onClick={() => setCounter((prev) => prev + 1)}>
      Counter {counter}
    </Button>
  );
}
