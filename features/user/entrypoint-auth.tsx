'use server';

import React from 'react';
import { AuthView } from './view-auth';

export const Auth: React.FC = async ({}) => {
  return (
    <div>
      <AuthView />
    </div>
  );
};
