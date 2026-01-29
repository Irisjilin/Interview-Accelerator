'use client';

import React, { useState } from 'react';
import { Plus, Trash2, ChevronRight } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { useAppStore } from '@/store';
import { CompanyFolder } from '@/types';
import Link from 'next/link';
import clsx from 'clsx';

export const CompaniesScreen: React.FC = () => {
  const [showNewCompany, setShowNewCompany] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newPosition, setNewPosition] = useState('');
  
  const companies = useAppStore((state) => state.companies);
  const addCompany = useAppStore((state) => state.addCompany);
  const deleteCompany = useAppStore((state) => state.deleteCompany);
  
  const handleAddCompany = () => {
    if (newCompanyName && newPosition) {
      const company: CompanyFolder = {
        id: Date.now().toString(),
        companyName: newCompanyName,
        position: newPosition,
        jd: null,
        interviewRounds: [],
        createdAt: Date.now(),
      };
      addCompany(company);
      setNewCompanyName('');
      setNewPosition('');
      setShowNewCompany(false);
    }
  };
  
  if (companies.length === 0 && !showNewCompany) {
    return (
      <div className="min-h-screen pb-24 px-4 pt-6">
        <h1 className="text-2xl font-bold text-white mb-6">Company Folders</h1>
        
        <Card className="p-8 text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-lavender-400/10 flex items-center justify-center">
              <Plus size={32} className="text-lavender-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white mb-2">No Companies Yet</h2>
            <p className="text-sm text-lavender-200/60 mb-4">
              Each company you apply to gets its own folder with custom answers
            </p>
          </div>
          
          <Button
            variant="primary"
            className="w-full"
            onClick={() => setShowNewCompany(true)}
          >
            <Plus size={20} /> Add Company
          </Button>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Company Folders</h1>
        <button
          onClick={() => setShowNewCompany(true)}
          className="p-2 rounded-card hover:bg-lavender-400/10 transition-colors"
        >
          <Plus size={24} className="text-lavender-400" />
        </button>
      </div>
      
      {/* New Company Form */}
      {showNewCompany && (
        <Card className="p-4 mb-6 space-y-3">
          <input
            type="text"
            placeholder="Company name"
            value={newCompanyName}
            onChange={(e) => setNewCompanyName(e.target.value)}
            className="w-full rounded-card bg-dark-purple-300/30 border border-lavender-400/20 px-4 py-3 text-white placeholder-lavender-400/50 focus:outline-none focus:border-lavender-400/60"
          />
          <input
            type="text"
            placeholder="Position (e.g., Senior Engineer)"
            value={newPosition}
            onChange={(e) => setNewPosition(e.target.value)}
            className="w-full rounded-card bg-dark-purple-300/30 border border-lavender-400/20 px-4 py-3 text-white placeholder-lavender-400/50 focus:outline-none focus:border-lavender-400/60"
          />
          <div className="flex gap-3">
            <Button variant="primary" className="flex-1" onClick={handleAddCompany}>
              Create
            </Button>
            <Button variant="secondary" className="flex-1" onClick={() => setShowNewCompany(false)}>
              Cancel
            </Button>
          </div>
        </Card>
      )}
      
      {/* Companies List */}
      <div className="space-y-3">
        {companies.map((company) => (
          <Link key={company.id} href={`/companies/${company.id}`}>
            <Card interactive className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{company.companyName}</h3>
                  <p className="text-sm text-lavender-200/60">{company.position}</p>
                  {company.jd && (
                    <p className="text-xs text-lavender-300/60 mt-1">✓ JD Uploaded</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <ChevronRight size={20} className="text-lavender-400/50" />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteCompany(company.id);
                    }}
                    className="p-2 rounded-card hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 size={18} className="text-red-400" />
                  </button>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};
