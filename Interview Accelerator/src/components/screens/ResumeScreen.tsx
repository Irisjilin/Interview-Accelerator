'use client';

import React, { useState } from 'react';
import { Upload, Edit2, Save, ChevronDown } from 'lucide-react';
import { Card, Button, Input } from '@/components/ui';
import { useAppStore } from '@/store';
import { ResumeProfile } from '@/types';
import clsx from 'clsx';

export const ResumeScreen: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<ResumeProfile>({
    name: '',
    email: '',
    phone: '',
    location: '',
    education: '',
    workExperience: '',
    skills: [],
    achievements: '',
  });
  
  const resumeProfile = useAppStore((state) => state.resumeProfile);
  const setResumeProfile = useAppStore((state) => state.setResumeProfile);
  
  React.useEffect(() => {
    if (resumeProfile) {
      setFormData(resumeProfile);
    }
  }, [resumeProfile]);
  
  const handleInputChange = (field: keyof ResumeProfile, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  
  const handleSave = () => {
    setResumeProfile(formData);
    setIsEditing(false);
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Placeholder: In production, parse PDF/DOCX/TXT
      console.log('File uploaded:', file.name);
      // For now, set placeholder data
      const mockProfile: ResumeProfile = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1 234 567 8900',
        location: 'San Francisco, CA',
        education: 'BS Computer Science, Stanford University',
        workExperience: 'Senior Software Engineer at TechCorp (3 years) | Software Engineer at StartupXYZ (2 years)',
        skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'System Design'],
        achievements: 'Led 5+ major product launches | 10M+ users impacted | 40% performance improvement',
      };
      setFormData(mockProfile);
      setResumeProfile(mockProfile);
    }
  };
  
  if (!resumeProfile && !isEditing) {
    return (
      <div className="min-h-screen pb-24 px-4 pt-6">
        <h1 className="text-2xl font-bold text-white mb-6">Your Resume</h1>
        
        <Card className="p-8 text-center space-y-4 border-2 border-dashed border-lavender-400/40">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-lavender-400/10 flex items-center justify-center">
              <Upload size={32} className="text-lavender-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white mb-2">Upload Your Resume</h2>
            <p className="text-sm text-lavender-200/60 mb-4">
              PDF, DOCX, or TXT formats supported. We'll extract key information automatically.
            </p>
          </div>
          
          <label className="block">
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button variant="primary" className="w-full cursor-pointer">
              <Upload size={20} /> Choose File
            </Button>
          </label>
          
          <p className="text-xs text-lavender-200/40">
            Your data is stored locally and never shared
          </p>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pb-24 px-4 pt-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Your Resume</h1>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 rounded-card hover:bg-lavender-400/10 transition-colors"
        >
          {isEditing ? <Save size={20} className="text-lavender-400" /> : <Edit2 size={20} className="text-lavender-400" />}
        </button>
      </div>
      
      <div className="space-y-4">
        <Input
          label="Full Name"
          value={formData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          disabled={!isEditing}
        />
        
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          disabled={!isEditing}
        />
        
        <Input
          label="Phone"
          type="phone"
          value={formData.phone}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          disabled={!isEditing}
        />
        
        <Input
          label="Location"
          value={formData.location}
          onChange={(e) => handleInputChange('location', e.target.value)}
          disabled={!isEditing}
        />
        
        <Input
          label="Education"
          type="textarea"
          value={formData.education}
          onChange={(e) => handleInputChange('education', e.target.value)}
          disabled={!isEditing}
        />
        
        <Input
          label="Work Experience"
          type="textarea"
          value={formData.workExperience}
          onChange={(e) => handleInputChange('workExperience', e.target.value)}
          disabled={!isEditing}
        />
        
        <div>
          <label className="block text-sm font-medium text-lavender-200 mb-2">Skills</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {formData.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-lavender-400/20 text-lavender-300 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
          {isEditing && (
            <Input
              placeholder="Add skills (comma-separated)"
              onChange={(e) => {
                const skills = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                handleInputChange('skills', skills);
              }}
            />
          )}
        </div>
        
        <Input
          label="Key Achievements & Impact"
          type="textarea"
          value={formData.achievements}
          onChange={(e) => handleInputChange('achievements', e.target.value)}
          disabled={!isEditing}
        />
        
        {isEditing && (
          <div className="flex gap-3 pt-4">
            <Button variant="primary" className="flex-1" onClick={handleSave}>
              Save Profile
            </Button>
            <Button variant="secondary" className="flex-1" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
