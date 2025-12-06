import { PiggyBank } from 'lucide-react';

export const Logo = () => {
  return (
    <div className="flex space-x-2 items-center dark:text-neutral-100">
      <PiggyBank />
      <div className="font-medium">Pig</div>
    </div>
  );
};
