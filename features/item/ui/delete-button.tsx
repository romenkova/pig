import { Button } from '@/ui/primitives';
import React, { useState } from 'react';

interface IProps {
  onClick?: () => void;
  isLoading?: boolean;
}

export const DeleteButton: React.FC<IProps> = ({ onClick, isLoading }) => {
  const [counter, setCounter] = useState(0);

  const clickHandler = () => {
    if (counter === 1) {
      onClick?.();
      setCounter(0);
      return;
    }

    setCounter((prev) => prev + 1);
  };

  return (
    <Button
      isLoading={isLoading}
      onClick={clickHandler}
      variant={counter === 0 ? 'secondary' : 'red'}
      className="w-full"
    >
      {counter === 0 ? 'Delete' : 'Click again to confirm'}
    </Button>
  );
};
