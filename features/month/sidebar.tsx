import React from 'react';
import { Plus } from 'lucide-react';
import { Month } from './month';
import { Button, Container } from '@/ui/primitives';
import { cn, routes } from '@/lib/utils';
import { MonthSelector } from './views/ui/month-selector';
import { Header } from '../user/views/ui/header/header';

interface IProps {
  month?: string;
}

export const Sidebar: React.FC<IProps> = ({ month }) => {
  return (
    <div
      className={cn(
        'sm:max-w-xs border-b sm:border-b-0 bg-white h-full sm:h-screen border-r border-primary-200',
        'dark:bg-neutral-800 dark:border-primary-700'
      )}
    >
      <div>
        <Header />

        <Container
          className={cn(
            'px-6 py-4 bg-primary-50 border-y border-primary-200 ',
            'dark:bg-primary-700 dark:border-primary-700'
          )}
        >
          <MonthSelector />
        </Container>

        <Container className="py-6 space-y-6">
          <Month month={month} />
          <Button Icon={Plus} scroll={false} href={routes.createItem('income')}>
            Add record
          </Button>
        </Container>
      </div>
    </div>
  );
};
