
import React, { useState } from 'react';
import { ResumeData, Education, Experience, Project, SkillCategory } from '../types';
import { Trash2, Plus, Sparkles, Loader2, GripVertical } from 'lucide-react';
import { polishBulletPoint } from '../services/geminiService';

interface ResumeFormProps {
  activeTab: string;
  resumeData: ResumeData;
  updatePersonalInfo: (field: keyof ResumeData['personalInfo'], value: string) => void;
  updateEducation: (id: string, field: keyof Education, value: string) => void;
  updateExperience: (id: string, field: keyof Experience, value: any) => void;
  updateProjects: (id: string, field: keyof Project, value: any) => void;
  updateSkills: (id: string, field: keyof SkillCategory, value: string) => void;
  removeItem: (section: keyof ResumeData, id: string) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({
  activeTab,
  resumeData,
  updatePersonalInfo,
  updateEducation,
  updateExperience,
  updateProjects,
  updateSkills,
  removeItem
}) => {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handlePolish = async (section: 'experience' | 'projects', itemId: string, bulletIndex: number, currentText: string) => {
    if (!currentText.trim()) return;
    const loadingKey = `${itemId}-${bulletIndex}`;
    setLoadingId(loadingKey);
    try {
      const enhanced = await polishBulletPoint(currentText);
      if (section === 'experience') {
        const item = resumeData.experience.find(e => e.id === itemId);
        if (item) {
          const newDesc = [...item.description];
          newDesc[bulletIndex] = enhanced;
          updateExperience(itemId, 'description', newDesc);
        }
      } else {
        const item = resumeData.projects.find(p => p.id === itemId);
        if (item) {
          const newDesc = [...item.description];
          newDesc[bulletIndex] = enhanced;
          updateProjects(itemId, 'description', newDesc);
        }
      }
    } finally {
      setLoadingId(null);
    }
  };

  const addBullet = (section: 'experience' | 'projects', itemId: string) => {
    if (section === 'experience') {
      const item = resumeData.experience.find(e => e.id === itemId);
      if (item) updateExperience(itemId, 'description', [...item.description, ""]);
    } else {
      const item = resumeData.projects.find(p => p.id === itemId);
      if (item) updateProjects(itemId, 'description', [...item.description, ""]);
    }
  };

  const removeBullet = (section: 'experience' | 'projects', itemId: string, bulletIndex: number) => {
    if (section === 'experience') {
      const item = resumeData.experience.find(e => e.id === itemId);
      if (item) updateExperience(itemId, 'description', item.description.filter((_, i) => i !== bulletIndex));
    } else {
      const item = resumeData.projects.find(p => p.id === itemId);
      if (item) updateProjects(itemId, 'description', item.description.filter((_, i) => i !== bulletIndex));
    }
  };

  if (activeTab === 'personal') {
    return (
      <div className="space-y-4">
        <InputField label="Full Name" value={resumeData.personalInfo.fullName} onChange={(val) => updatePersonalInfo('fullName', val)} placeholder="John Doe" />
        <InputField label="Phone Number" value={resumeData.personalInfo.phoneNumber} onChange={(val) => updatePersonalInfo('phoneNumber', val)} placeholder="123-456-7890" />
        <InputField label="Email Address" value={resumeData.personalInfo.email} onChange={(val) => updatePersonalInfo('email', val)} placeholder="john@example.com" />
        <InputField label="LinkedIn URL" value={resumeData.personalInfo.linkedin} onChange={(val) => updatePersonalInfo('linkedin', val)} placeholder="linkedin.com/in/johndoe" />
        <InputField label="GitHub URL" value={resumeData.personalInfo.github} onChange={(val) => updatePersonalInfo('github', val)} placeholder="github.com/johndoe" />
        <InputField label="Portfolio Website" value={resumeData.personalInfo.website} onChange={(val) => updatePersonalInfo('website', val)} placeholder="johndoe.com" />
      </div>
    );
  }

  if (activeTab === 'education') {
    return (
      <div className="space-y-8">
        {resumeData.education.map((edu, idx) => (
          <div key={edu.id} className="relative p-4 border border-slate-100 rounded-lg bg-slate-50/50 group">
            <button onClick={() => removeItem('education', edu.id)} className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 size={16} />
            </button>
            <div className="space-y-3">
              <InputField label="Institution" value={edu.institution} onChange={(val) => updateEducation(edu.id, 'institution', val)} />
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Location" value={edu.location} onChange={(val) => updateEducation(edu.id, 'location', val)} />
                <InputField label="Date Range" value={edu.date} onChange={(val) => updateEducation(edu.id, 'date', val)} />
              </div>
              <InputField label="Degree" value={edu.degree} onChange={(val) => updateEducation(edu.id, 'degree', val)} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activeTab === 'experience') {
    return (
      <div className="space-y-8">
        {resumeData.experience.map((exp) => (
          <div key={exp.id} className="relative p-4 border border-slate-100 rounded-lg bg-slate-50/50 group">
            <button onClick={() => removeItem('experience', exp.id)} className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 size={16} />
            </button>
            <div className="space-y-3">
              <InputField label="Company" value={exp.company} onChange={(val) => updateExperience(exp.id, 'company', val)} />
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Title / Role" value={exp.title} onChange={(val) => updateExperience(exp.id, 'title', val)} />
                <InputField label="Date Range" value={exp.date} onChange={(val) => updateExperience(exp.id, 'date', val)} />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bullet Points</label>
                {exp.description.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex gap-2 items-start">
                    <textarea
                      value={bullet}
                      onChange={(e) => {
                        const newDesc = [...exp.description];
                        newDesc[bIdx] = e.target.value;
                        updateExperience(exp.id, 'description', newDesc);
                      }}
                      className="flex-1 text-sm p-2 border border-slate-200 rounded-md focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none resize-none min-h-[60px]"
                      placeholder="Achieved X by doing Y results in Z..."
                    />
                    <div className="flex flex-col gap-1">
                      <button 
                        onClick={() => handlePolish('experience', exp.id, bIdx, bullet)}
                        disabled={loadingId === `${exp.id}-${bIdx}`}
                        className="p-1.5 text-blue-500 hover:bg-blue-50 rounded transition-colors"
                        title="AI Polish"
                      >
                        {loadingId === `${exp.id}-${bIdx}` ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                      </button>
                      <button 
                        onClick={() => removeBullet('experience', exp.id, bIdx)}
                        className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => addBullet('experience', exp.id)}
                  className="w-full py-1.5 border border-dashed border-slate-300 rounded-md text-xs text-slate-500 hover:border-slate-400 hover:bg-white transition-all flex items-center justify-center gap-1"
                >
                  <Plus size={14} /> Add Bullet
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activeTab === 'projects') {
    return (
      <div className="space-y-8">
        {resumeData.projects.map((proj) => (
          <div key={proj.id} className="relative p-4 border border-slate-100 rounded-lg bg-slate-50/50 group">
            <button onClick={() => removeItem('projects', proj.id)} className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 size={16} />
            </button>
            <div className="space-y-3">
              <InputField label="Project Name" value={proj.name} onChange={(val) => updateProjects(proj.id, 'name', val)} />
              <InputField label="Technologies (comma separated)" value={proj.technologies} onChange={(val) => updateProjects(proj.id, 'technologies', val)} />
              <InputField label="Date" value={proj.date} onChange={(val) => updateProjects(proj.id, 'date', val)} />
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bullet Points</label>
                {proj.description.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex gap-2 items-start">
                    <textarea
                      value={bullet}
                      onChange={(e) => {
                        const newDesc = [...proj.description];
                        newDesc[bIdx] = e.target.value;
                        updateProjects(proj.id, 'description', newDesc);
                      }}
                      className="flex-1 text-sm p-2 border border-slate-200 rounded-md focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none resize-none min-h-[60px]"
                      placeholder="Built a..."
                    />
                    <div className="flex flex-col gap-1">
                      <button 
                        onClick={() => handlePolish('projects', proj.id, bIdx, bullet)}
                        disabled={loadingId === `${proj.id}-${bIdx}`}
                        className="p-1.5 text-blue-500 hover:bg-blue-50 rounded transition-colors"
                        title="AI Polish"
                      >
                        {loadingId === `${proj.id}-${bIdx}` ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                      </button>
                      <button 
                        onClick={() => removeBullet('projects', proj.id, bIdx)}
                        className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => addBullet('projects', proj.id)}
                  className="w-full py-1.5 border border-dashed border-slate-300 rounded-md text-xs text-slate-500 hover:border-slate-400 hover:bg-white transition-all flex items-center justify-center gap-1"
                >
                  <Plus size={14} /> Add Bullet
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activeTab === 'skills') {
    return (
      <div className="space-y-4">
        {resumeData.skills.map((skill) => (
          <div key={skill.id} className="relative p-4 border border-slate-100 rounded-lg bg-slate-50/50 group">
            <button onClick={() => removeItem('skills', skill.id)} className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 size={16} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <InputField label="Category" value={skill.category} onChange={(val) => updateSkills(skill.id, 'category', val)} placeholder="e.g. Languages" />
              <InputField label="Items" value={skill.items} onChange={(val) => updateSkills(skill.id, 'items', val)} placeholder="Python, Java..." />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
};

const InputField: React.FC<{ label: string; value: string; onChange: (val: string) => void; placeholder?: string }> = ({ label, value, onChange, placeholder }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full text-sm p-2 border border-slate-200 rounded-md focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all"
      placeholder={placeholder}
    />
  </div>
);

export default ResumeForm;
