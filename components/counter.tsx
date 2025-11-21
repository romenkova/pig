'use client';

import { useState } from 'react';
import { Button } from './ui/button';

export function Counter() {
  const [counter, setCounter] = useState(1);

  return (
    <Button onClick={() => setCounter((prev) => prev + 1)}>
      Counter {counter}
    </Button>
  );
}
