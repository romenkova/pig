import { ItemPlaceholder } from '@/ui/domain';
import { Container } from '@/ui/primitives';
import React from 'react';

export const EmptyState: React.FC = () => {
  return (
    <Container>
      <p className="text-primary-400 py-2">Nothing here yet</p>
      <ItemPlaceholder />
      <ItemPlaceholder />
    </Container>
  );
};
