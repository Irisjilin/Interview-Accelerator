'use client';

import { useEffect } from 'react';
import { ResumeScreen } from '@/components/screens/ResumeScreen';
import { initializeStore } from '@/store';

export default function ResumePage() {
  useEffect(() => {
    initializeStore();
  }, []);

  return <ResumeScreen />;
}
