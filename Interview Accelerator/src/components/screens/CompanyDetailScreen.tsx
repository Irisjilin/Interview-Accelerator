'use client';

import React, { useState, useEffect } from 'react';
import { Upload, Copy, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { useAppStore } from '@/store';
import Link from 'next/link';
import clsx from 'clsx';

const QUESTIONS = [
  { id: 'q0', title: 'Company Overview', category: 'Foundation' },
  { id: 'q1', title: 'Self Introduction', category: 'Personal' },
  { id: 'q2', title: 'Why Company?', category: 'Company' },
  { id: 'q3', title: 'Why Role?', category: 'Role' },
  { id: 'q4', title: 'Why Me?', category: 'Personal' },
  { id: 'q5', title: 'Career Path', category: 'Growth' },
  { id: 'q6', title: 'Greatest Achievement', category: 'Impact' },
  { id: 'q7', title: 'Biggest Challenge', category: 'Resilience' },
  { id: 'q8', title: 'Cross-industry Motivation', category: 'Growth' },
];

interface AnswerCardProps {
  question: string;
  englishText: string;
  chineseText: string;
  onCopy: () => void;
}

const AnswerCard: React.FC<AnswerCardProps> = ({
  question,
  englishText,
  chineseText,
  onCopy,
}) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-white text-sm">{question}</h3>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-1 rounded hover:bg-lavender-400/10 transition-colors"
        >
          {expanded ? (
            <ChevronUp size={18} className="text-lavender-400" />
          ) : (
            <ChevronDown size={18} className="text-lavender-400" />
          )}
        </button>
      </div>
      
      {expanded && (
        <div className="space-y-3 pt-3 border-t border-lavender-400/20">
          <div>
            <p className="text-xs font-semibold text-lavender-300 mb-2">English (Spoken)</p>
            <p className="text-sm text-lavender-100/80 leading-relaxed">{englishText}</p>
          </div>
          
          <div>
            <p className="text-xs font-semibold text-lavender-300 mb-2">中文提纲</p>
            <p className="text-sm text-lavender-100/80 leading-relaxed">{chineseText}</p>
          </div>
          
          <button
            onClick={onCopy}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-card bg-lavender-500/20 hover:bg-lavender-500/30 text-lavender-300 transition-colors text-sm"
          >
            <Copy size={16} /> Copy Both
          </button>
        </div>
      )}
    </Card>
  );
};

export const CompanyDetailScreen: React.FC<{ companyId: string }> = ({ companyId }) => {
  const company = useAppStore((state) =>
    state.companies.find((c) => c.id === companyId)
  );
  
  const [activeTab, setActiveTab] = useState<'jd' | 'qa'>('qa');
  const [jdFile, setJdFile] = useState<string | null>(null);
  const [generatedAnswers, setGeneratedAnswers] = useState<Record<string, { english: string; chinese: string }>>({
    q0: {
      english: 'Apple Inc. is a world-leading technology company focused on designing and manufacturing cutting-edge consumer electronics, software, and services. With headquarters in Cupertino, California, Apple operates in more than 170 countries and maintains a dominant market position in smartphones, tablets, and wearables. Their business model centers on premium hardware integrated with proprietary software and services (App Store, Apple Music, iCloud), generating over $383 billion in annual revenue. Key customers include both individual consumers and enterprise organizations globally. The company employs approximately 161,000 people and stands as the most valuable public company by market capitalization, leading the industry in innovation, design excellence, and customer loyalty.',
      chinese: 'Apple是全球领先的科技公司，总部位于加州库比蒂诺，专注于设计和制造创新的消费类电子产品、软件和服务。年收益超过3830亿美元，在全球超170个国家运营。业务模式围绕高端硬件与专有软件和服务（App Store、Apple Music、iCloud）的整合。拥有约16万名员工，是全球市值最高的上市公司。',
    },
    q1: {
      english: 'Hi, I\'m a software engineer with 5 years of experience building scalable, user-centric applications. At my previous role, I led a team that redesigned our backend architecture, reducing latency by 40% and improving system reliability. I\'m proficient in React, TypeScript, Node.js, and cloud platforms like AWS. Beyond technical skills, I\'m passionate about solving complex problems and collaborating with cross-functional teams to ship products that impact millions of users. I\'m drawn to Apple because of your commitment to excellence and innovation.',
      chinese: '我是一名拥有5年经验的软件工程师，专注于构建可扩展的以用户为中心的应用。在前公司，我领导团队重构后端架构，降低延迟40%并提升系统可靠性。精通React、TypeScript、Node.js和AWS等云平台。我热衷于解决复杂问题并与跨职能团队合作，推出影响数百万用户的产品。我被Apple的卓越和创新承诺所吸引。',
    },
  });
  
  if (!company) {
    return (
      <div className="min-h-screen pb-24 px-4 pt-6">
        <p className="text-lavender-200/60">Company not found</p>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      {/* Header */}
      <div className="mb-6">
        <Link href="/companies" className="text-lavender-400 text-sm mb-3 inline-block">
          ← Back to Companies
        </Link>
        <h1 className="text-2xl font-bold text-white">{company.companyName}</h1>
        <p className="text-sm text-lavender-200/60">{company.position}</p>
      </div>
      
      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-dark-purple-300/30 p-1 rounded-card">
        <button
          onClick={() => setActiveTab('jd')}
          className={clsx(
            'flex-1 py-2 px-4 rounded-card font-medium transition-all duration-300',
            activeTab === 'jd'
              ? 'bg-lavender-500 text-white'
              : 'text-lavender-200/60 hover:text-lavender-200'
          )}
        >
          Job Description
        </button>
        <button
          onClick={() => setActiveTab('qa')}
          className={clsx(
            'flex-1 py-2 px-4 rounded-card font-medium transition-all duration-300',
            activeTab === 'qa'
              ? 'bg-lavender-500 text-white'
              : 'text-lavender-200/60 hover:text-lavender-200'
          )}
        >
          Q&A
        </button>
      </div>
      
      {/* JD Tab */}
      {activeTab === 'jd' && (
        <div className="space-y-4">
          {!company.jd ? (
            <Card className="p-8 text-center space-y-4 border-2 border-dashed border-lavender-400/40">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-lavender-400/10 flex items-center justify-center">
                  <Upload size={32} className="text-lavender-400" />
                </div>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white mb-2">Upload Job Description</h2>
                <p className="text-sm text-lavender-200/60 mb-4">
                  PDF, DOCX, TXT, or screenshot. We'll extract responsibilities, requirements, and keywords.
                </p>
              </div>
              
              <label className="block">
                <input
                  type="file"
                  accept=".pdf,.docx,.txt,image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setJdFile(e.target.files[0].name);
                      console.log('JD uploaded:', e.target.files[0].name);
                    }
                  }}
                  className="hidden"
                />
                <Button variant="primary" className="w-full cursor-pointer">
                  <Upload size={20} /> Choose File
                </Button>
              </label>
            </Card>
          ) : (
            <Card className="p-4">
              <h3 className="font-semibold text-white mb-3">Parsed JD</h3>
              <div className="space-y-4 text-sm text-lavender-100/80">
                <div>
                  <p className="font-medium text-lavender-300 mb-1">Responsibilities</p>
                  <p>{company.jd.responsibilities}</p>
                </div>
                <div>
                  <p className="font-medium text-lavender-300 mb-1">Requirements</p>
                  <p>{company.jd.requirements}</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}
      
      {/* Q&A Tab */}
      {activeTab === 'qa' && (
        <div className="space-y-3">
          {QUESTIONS.map((q) => {
            const answer = generatedAnswers[q.id];
            return (
              <AnswerCard
                key={q.id}
                question={q.title}
                englishText={
                  answer?.english ||
                  'Loading... Or upload JD to generate personalized answer'
                }
                chineseText={
                  answer?.chinese ||
                  '加载中...或上传职位描述以生成个性化答案'
                }
                onCopy={() => {
                  const text = `${q.title}\n\nEnglish:\n${answer?.english}\n\n中文:\n${answer?.chinese}`;
                  navigator.clipboard.writeText(text);
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
