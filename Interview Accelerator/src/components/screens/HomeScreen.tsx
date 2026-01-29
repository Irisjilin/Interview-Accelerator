'use client';

import React, { useState } from 'react';
import { Upload, CheckCircle, ChevronRight } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import Link from 'next/link';
import { useAppStore } from '@/store';

export const HomeScreen: React.FC = () => {
  const resumeProfile = useAppStore((state) => state.resumeProfile);
  const companies = useAppStore((state) => state.companies);
  
  const completionSteps = [
    {
      number: 1,
      title: 'Upload Resume',
      description: 'Your career foundation',
      completed: !!resumeProfile,
      href: '/resume',
    },
    {
      number: 2,
      title: 'Company Folders',
      description: `${companies.length} companies added`,
      completed: companies.length > 0,
      href: '/companies',
    },
    {
      number: 3,
      title: 'Generate Answers',
      description: 'Tailored interview prep',
      completed: false,
      href: companies.length > 0 ? `/companies/${companies[0]?.id}` : '#',
    },
  ];
  
  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      {/* Hero */}
      <div className="space-y-3 mb-8">
        <div className="inline-block px-4 py-2 rounded-card bg-lavender-400/10 border border-lavender-400/30">
          <span className="text-sm font-medium text-lavender-300">Your Interview Companion</span>
        </div>
        <h1 className="text-3xl font-bold text-white leading-tight">
          VIBE Interview <br /> Answer Generator
        </h1>
        <p className="text-lavender-200/70 text-base">
          Smart, tailored answers for every company you apply to
        </p>
      </div>
      
      {/* Progress Steps */}
      <div className="space-y-3 mb-8">
        {completionSteps.map((step, idx) => (
          <Link key={step.number} href={step.href}>
            <Card interactive className="p-4">
              <div className="flex items-center gap-4">
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step.completed
                      ? 'bg-lavender-500/30 text-lavender-300'
                      : 'bg-lavender-400/10 text-lavender-400'
                  }`}
                >
                  {step.completed ? (
                    <CheckCircle size={24} />
                  ) : (
                    <span>{step.number}</span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{step.title}</h3>
                  <p className="text-sm text-lavender-200/60">{step.description}</p>
                </div>
                <ChevronRight size={20} className="text-lavender-400/50" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
      
      {/* Quick Actions */}
      {resumeProfile && companies.length > 0 && (
        <Card className="p-6 bg-gradient-card border border-lavender-500/30">
          <h2 className="text-lg font-semibold text-white mb-4">Ready to prepare?</h2>
          <Button className="w-full" variant="primary">
            Start Answering Questions
          </Button>
        </Card>
      )}
      
      {/* Info Card */}
      <Card className="mt-6 p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lavender-300">How it works</h3>
          <ul className="space-y-2 text-sm text-lavender-200/70">
            <li className="flex gap-2">
              <span>✓</span>
              <span>Upload your resume once</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Create a folder for each company</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Upload job descriptions</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Generate tailored answers instantly</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
};
