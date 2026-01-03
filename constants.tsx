
import React from 'react';
import { Project, SkillCategory, Experience } from './types';

export const SKILLS: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["C", "C++", "Python", "JavaScript", "TypeScript", "Dart"],
    icon: "code"
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Express", "REST APIs", "MongoDB", "SQL"],
    icon: "server"
  },
  {
    title: "DevOps & Cloud",
    skills: ["Docker", "CI/CD", "GitHub Actions", "Linux", "AWS (Basic)"],
    icon: "cloud"
  },
  {
    title: "Frontend",
    skills: ["React", "Tailwind CSS", "HTML", "CSS"],
    icon: "layout"
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
    icon: "terminal"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Backend Development Intern",
    company: "PearlThoughts",
    period: "2024 - Present",
    points: [
      "Built REST APIs using Node.js & MongoDB for scalable services.",
      "Optimized database queries and backend performance.",
      "Collaborated in a professional production-level development environment."
    ]
  },
  {
    role: "Web Development Intern",
    company: "Bansi Infotech Limited",
    period: "2024",
    points: [
      "Developed responsive user interfaces with modern frontend frameworks.",
      "Integrated third-party APIs and ensured seamless backend communication."
    ]
  },
  {
    role: "Open Source Contributor",
    company: "GirlScript Summer of Code",
    period: "2023",
    points: [
      "Resolved bugs and improved documentation for multiple open-source repositories.",
      "Collaborated with diverse teams using Git and GitHub workflows."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Personal Portfolio",
    description: "A premium, dark-themed developer portfolio built with React and Tailwind CSS.",
    tags: ["React", "Tailwind", "Vercel"],
    github: "#",
    demo: "#",
    image: "https://picsum.photos/seed/port/800/450"
  },
  {
    title: "Scalable CRUD API",
    description: "Robust backend system for inventory management with JWT authentication.",
    tags: ["Node.js", "Express", "MongoDB"],
    github: "#",
    image: "https://picsum.photos/seed/api/800/450"
  },
  {
    title: "Real-time Chat App",
    description: "High-performance messaging app featuring instant delivery and presence tracking.",
    tags: ["WebSockets", "Socket.io", "React"],
    github: "#",
    image: "https://picsum.photos/seed/chat/800/450"
  },
  {
    title: "AI WhatsApp Bot",
    description: "Intelligent chatbot integrated with WhatsApp using Gemini API and Twilio.",
    tags: ["Python", "Twilio", "Gemini API"],
    github: "#",
    image: "https://picsum.photos/seed/ai/800/450"
  }
];

export const Icons = {
  Github: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.841 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>,
  Linkedin: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>,
  ExternalLink: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>,
  Download: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>,
  Code: () => <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>,
  Server: () => <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"/></svg>,
  Cloud: () => <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>,
  Layout: () => <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>,
  Terminal: () => <svg className="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>,
};
