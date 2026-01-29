
import React from 'react';
import { ResumeData } from '../types';

interface ResumePreviewProps {
  data: ResumeData;
  scale?: number;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, scale = 1 }) => {
  return (
    <div className="resume-preview-container bg-slate-200/50 p-4 md:p-8 flex justify-center overflow-auto no-scrollbar flex-1 h-full">
      <div 
        id="resume-preview"
        className="bg-white shadow-2xl resume-serif text-black origin-top transition-transform duration-200 ease-in-out selection:bg-blue-100"
        style={{ 
          width: '8.5in', 
          height: '11in', 
          padding: '0.6in 0.75in', // Exact Jake's Resume Geometry
          fontSize: '11pt',
          lineHeight: '1.25',
          transform: `scale(${scale})`,
          marginBottom: `calc(11in * (${scale} - 1))`,
          boxSizing: 'border-box'
        }}
      >
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="text-[32pt] mb-1 leading-none font-bold tracking-normal text-black">
            {data.personalInfo.fullName}
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-1 text-[11pt]">
            {data.personalInfo.phoneNumber && <span>{data.personalInfo.phoneNumber}</span>}
            {data.personalInfo.phoneNumber && data.personalInfo.email && <span className="mx-1">|</span>}
            
            {data.personalInfo.email && (
              <a href={`mailto:${data.personalInfo.email}`} className="underline underline-offset-2 text-black">
                {data.personalInfo.email}
              </a>
            )}
            {data.personalInfo.email && data.personalInfo.linkedin && <span className="mx-1">|</span>}
            
            {data.personalInfo.linkedin && (
              <a href={`https://${data.personalInfo.linkedin}`} className="underline underline-offset-2 text-black">
                {data.personalInfo.linkedin}
              </a>
            )}
            {data.personalInfo.linkedin && data.personalInfo.github && <span className="mx-1">|</span>}
            
            {data.personalInfo.github && (
              <a href={`https://${data.personalInfo.github}`} className="underline underline-offset-2 text-black">
                {data.personalInfo.github}
              </a>
            )}
            {data.personalInfo.github && data.personalInfo.website && <span className="mx-1">|</span>}
            
            {data.personalInfo.website && (
              <a href={`https://${data.personalInfo.website}`} className="underline underline-offset-2 text-black">
                {data.personalInfo.website}
              </a>
            )}
          </div>
        </div>

        {/* Education */}
        <Section title="EDUCATION">
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between items-baseline text-[11pt]">
                <span className="font-bold text-black">{edu.institution}</span>
                <span className="text-black">{edu.location}</span>
              </div>
              <div className="flex justify-between items-baseline italic text-[11pt]">
                <span className="text-black">{edu.degree}</span>
                <span className="text-black">{edu.date}</span>
              </div>
            </div>
          ))}
        </Section>

        {/* Experience */}
        <Section title="EXPERIENCE">
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-2">
              <div className="flex justify-between items-baseline text-[11pt]">
                <span className="font-bold text-black">{exp.title}</span>
                <span className="text-black">{exp.date}</span>
              </div>
              <div className="flex justify-between items-baseline italic text-[11pt] mb-1">
                <span className="text-black">{exp.company}</span>
                <span className="text-black">{exp.location}</span>
              </div>
              <ul className="list-disc ml-5 space-y-0 text-[11pt]">
                {exp.description.map((desc, idx) => desc.trim() && (
                  <li key={idx} className="pl-1 leading-[1.3] text-black">{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        {/* Projects */}
        <Section title="PROJECTS">
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-2">
              <div className="flex justify-between items-baseline mb-1 text-[11pt]">
                <span className="text-black">
                  <span className="font-bold">{proj.name}</span>{' '}
                  <span className="font-normal mx-0.5">|</span>{' '}
                  <span className="italic">{proj.technologies}</span>
                </span>
                <span className="text-black">{proj.date}</span>
              </div>
              <ul className="list-disc ml-5 space-y-0 text-[11pt]">
                {proj.description.map((desc, idx) => desc.trim() && (
                  <li key={idx} className="pl-1 leading-[1.3] text-black">{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        {/* Skills */}
        <Section title="TECHNICAL SKILLS">
          <div className="space-y-0 text-[11pt]">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex gap-2 leading-[1.3]">
                <span className="font-bold shrink-0 text-black">{skill.category}:</span>
                <span className="text-black">{skill.items}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-4">
    <h2 className="text-[12pt] font-bold border-b border-black mb-2 uppercase tracking-wide text-black">
      {title}
    </h2>
    {children}
  </div>
);

export default ResumePreview;
