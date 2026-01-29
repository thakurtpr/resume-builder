
import { ResumeData } from './types';

export const INITIAL_DATA: ResumeData = {
  personalInfo: {
    fullName: "Jake Ryan",
    phoneNumber: "123-456-7890",
    email: "jake@su.edu",
    linkedin: "linkedin.com/in/jake",
    github: "github.com/jake",
    website: ""
  },
  education: [
    {
      id: "edu-1",
      institution: "Southwestern University",
      location: "Georgetown, TX",
      degree: "Bachelor of Arts in Computer Science, Minor in Business",
      date: "Aug. 2018 – May 2021"
    },
    {
      id: "edu-2",
      institution: "Blinn College",
      location: "Bryan, TX",
      degree: "Associate's in Liberal Arts",
      date: "Aug. 2014 – May 2018"
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "Undergraduate Research Assistant",
      location: "Texas A&M University",
      title: "College Station, TX",
      date: "June 2020 – Present",
      description: [
        "Developed a REST API using FastAPI and PostgreSQL to store data from learning management systems",
        "Developed a full-stack web application using Flask, React, PostgreSQL and Docker to analyze GitHub data",
        "Explored ways to visualize GitHub collaboration in a classroom setting"
      ]
    },
    {
      id: "exp-2",
      company: "Information Technology Support Specialist",
      location: "Southwestern University",
      title: "Georgetown, TX",
      date: "Sep. 2018 – Present",
      description: [
        "Communicate with managers to set up campus computers used on campus",
        "Assess and troubleshoot computer problems brought by students, faculty and staff",
        "Maintain upkeep of computers, classroom equipment, and 200 printers across campus"
      ]
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "Gitlytics",
      technologies: "Python, Flask, React, PostgreSQL, Docker",
      date: "June 2020 – Present",
      description: [
        "Developed a full-stack web application using with Flask serving a REST API with React as the frontend",
        "Implemented GitHub OAuth to get data from user's repositories",
        "Visualized GitHub data to show collaboration",
        "Used Celery and Redis for asynchronous tasks"
      ]
    }
  ],
  skills: [
    {
      id: "skill-1",
      category: "Languages",
      items: "Java, Python, C/C++, SQL (Postgres), JavaScript, HTML/CSS, R"
    },
    {
      id: "skill-2",
      category: "Frameworks",
      items: "React, Node.js, Flask, JUnit, WordPress"
    },
    {
      id: "skill-3",
      category: "Developer Tools",
      items: "Git, Docker, Google Cloud Platform, VS Code"
    },
    {
      id: "skill-4",
      category: "Libraries",
      items: "pandas, NumPy, Matplotlib"
    }
  ]
};
