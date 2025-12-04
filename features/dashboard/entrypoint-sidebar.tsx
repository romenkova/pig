import React from 'react';
import { Header } from '../user/ui/header/header';
import { Plus } from 'lucide-react';
import { MonthSelector } from '../month/ui/month-selector';
import { Month } from '../month/entrypoint-month';
import { Button, Container } from '@/ui/primitives';
import { routes } from '@/lib/utils';

interface IProps {
  month?: string;
}

export const Sidebar: React.FC<IProps> = ({ month }) => {
  return (
    <div className="border-b sm:border-b-0 bg-white h-full sm:min-h-screen border-r border-primary-200 sm:max-h-screen">
      <Header />

      <Container className="px-6 py-4 bg-primary-50 border-y border-primary-200">
        <MonthSelector />
      </Container>

      <Container className="py-6 space-y-6">
        <Month month={month} />
        <Button Icon={Plus} href={routes.createItem('income')}>
          Add record
        </Button>
      </Container>
    </div>
  );
};
