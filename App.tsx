
import React, { useState, useCallback } from 'react';
import { ResumeData, Education, Experience, Project, SkillCategory } from './types';
import { INITIAL_DATA } from './constants';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import { Download, Layout, Sparkles, User, GraduationCap, Briefcase, Code, Terminal, ZoomIn, ZoomOut } from 'lucide-react';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState<'personal' | 'education' | 'experience' | 'projects' | 'skills'>('personal');
  const [previewScale, setPreviewScale] = useState(0.85);

  const updatePersonalInfo = (field: keyof ResumeData['personalInfo'], value: string) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const updateProjects = (id: string, field: keyof Project, value: any) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
    }));
  };

  const updateSkills = (id: string, field: keyof SkillCategory, value: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(skill => skill.id === id ? { ...skill, [field]: value } : skill)
    }));
  };

  const addItem = (section: 'education' | 'experience' | 'projects' | 'skills') => {
    const id = `${section}-${Date.now()}`;
    let newItem: any;

    if (section === 'education') newItem = { id, institution: "", location: "", degree: "", date: "" };
    else if (section === 'experience') newItem = { id, company: "", location: "", title: "", date: "", description: [""] };
    else if (section === 'projects') newItem = { id, name: "", technologies: "", date: "", description: [""] };
    else if (section === 'skills') newItem = { id, category: "", items: "" };

    setResumeData(prev => ({ ...prev, [section]: [...prev[section], newItem] }));
  };

  const removeItem = (section: keyof ResumeData, id: string) => {
    setResumeData(prev => {
      const currentSection = prev[section];
      if (Array.isArray(currentSection)) {
        return {
          ...prev,
          [section]: currentSection.filter((item: any) => item.id !== id)
        };
      }
      return prev;
    });
  };

  const handlePrint = () => {
    // Before printing, reset scale to 1 to ensure correct PDF dimensions
    const originalScale = previewScale;
    setPreviewScale(1);
    setTimeout(() => {
      window.print();
      setPreviewScale(originalScale);
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f5f9]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 no-print shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 text-white p-2 rounded-lg">
              <Layout size={20} />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Jake's Resume Builder</h1>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="flex items-center bg-slate-100 rounded-lg p-1 mr-4">
              <button 
                onClick={() => setPreviewScale(prev => Math.max(0.4, prev - 0.1))}
                className="p-1.5 hover:bg-white rounded-md text-slate-500 transition-all active:scale-95"
              >
                <ZoomOut size={16} />
              </button>
              <span className="px-2 text-xs font-semibold text-slate-600 w-12 text-center">
                {Math.round(previewScale * 100)}%
              </span>
              <button 
                onClick={() => setPreviewScale(prev => Math.min(1.5, prev + 0.1))}
                className="p-1.5 hover:bg-white rounded-md text-slate-500 transition-all active:scale-95"
              >
                <ZoomIn size={16} />
              </button>
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-lg transition-all font-semibold shadow-md active:scale-95 text-sm"
            >
              <Download size={18} />
              Export PDF
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row no-print h-[calc(100vh-64px)] overflow-hidden">
        {/* Sidebar Controls - Left */}
        <div className="w-full md:w-[450px] lg:w-[500px] flex flex-col gap-4 p-6 bg-white border-r border-slate-200 overflow-y-auto no-scrollbar shadow-inner">
          {/* Tabs for Navigation */}
          <div className="grid grid-cols-5 bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('personal')}
              className={`p-2.5 flex flex-col items-center justify-center rounded-lg transition-all ${activeTab === 'personal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Personal Info"
            >
              <User size={18} />
            </button>
            <button 
              onClick={() => setActiveTab('education')}
              className={`p-2.5 flex flex-col items-center justify-center rounded-lg transition-all ${activeTab === 'education' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Education"
            >
              <GraduationCap size={18} />
            </button>
            <button 
              onClick={() => setActiveTab('experience')}
              className={`p-2.5 flex flex-col items-center justify-center rounded-lg transition-all ${activeTab === 'experience' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Experience"
            >
              <Briefcase size={18} />
            </button>
            <button 
              onClick={() => setActiveTab('projects')}
              className={`p-2.5 flex flex-col items-center justify-center rounded-lg transition-all ${activeTab === 'projects' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Projects"
            >
              <Terminal size={18} />
            </button>
            <button 
              onClick={() => setActiveTab('skills')}
              className={`p-2.5 flex flex-col items-center justify-center rounded-lg transition-all ${activeTab === 'skills' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Skills"
            >
              <Code size={18} />
            </button>
          </div>

          {/* Form Content */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="py-4 border-b border-slate-100 flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 capitalize">
                {activeTab === 'personal' ? 'Personal Details' : activeTab}
              </h2>
              {activeTab !== 'personal' && (
                <button 
                  onClick={() => addItem(activeTab as any)}
                  className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded-md hover:bg-slate-800 transition-colors font-bold shadow-sm"
                >
                  + Add Item
                </button>
              )}
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
              <ResumeForm 
                activeTab={activeTab}
                resumeData={resumeData}
                updatePersonalInfo={updatePersonalInfo}
                updateEducation={updateEducation}
                updateExperience={updateExperience}
                updateProjects={updateProjects}
                updateSkills={updateSkills}
                removeItem={removeItem}
              />
            </div>
          </div>
          
          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-3 mt-4">
            <Sparkles className="text-indigo-600 shrink-0 mt-0.5" size={18} />
            <div>
              <p className="text-sm font-bold text-indigo-900">AI Enhancement</p>
              <p className="text-[11px] text-indigo-700 leading-relaxed font-medium">
                Click <span className="underline decoration-indigo-300">Polish</span> to use Gemini for impactful action-oriented bullet points.
              </p>
            </div>
          </div>
        </div>

        {/* Resume Preview - Right */}
        <ResumePreview data={resumeData} scale={previewScale} />
      </main>

      <div className="print-only hidden">
         <ResumePreview data={resumeData} scale={1} />
      </div>
    </div>
  );
};

export default App;
