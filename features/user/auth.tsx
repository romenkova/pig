'use server';

import React from 'react';
import { AuthView } from './views/auth';

export const Auth: React.FC = async () => {
  return <AuthView />;
};
