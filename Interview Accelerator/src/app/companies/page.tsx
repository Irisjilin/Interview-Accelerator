'use client';

import { useEffect } from 'react';
import { CompaniesScreen } from '@/components/screens/CompaniesScreen';
import { initializeStore } from '@/store';

export default function CompaniesPage() {
  useEffect(() => {
    initializeStore();
  }, []);

  return <CompaniesScreen />;
}
