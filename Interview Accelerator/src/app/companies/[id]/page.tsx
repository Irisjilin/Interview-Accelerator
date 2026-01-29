'use client';

import { useEffect } from 'react';
import { CompanyDetailScreen } from '@/components/screens/CompanyDetailScreen';
import { initializeStore } from '@/store';

export default function CompanyDetailPage({
  params,
}: {
  params: { id: string };
}) {
  useEffect(() => {
    initializeStore();
  }, []);

  return <CompanyDetailScreen companyId={params.id} />;
}
