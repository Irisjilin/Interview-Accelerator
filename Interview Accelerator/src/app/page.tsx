'use client';

import { useEffect } from 'react';
import { HomeScreen } from '@/components/screens/HomeScreen';
import { initializeStore } from '@/store';

export default function Home() {
  useEffect(() => {
    initializeStore();
  }, []);

  return <HomeScreen />;
}
