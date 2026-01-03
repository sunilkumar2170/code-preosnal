
import React, { useState, useEffect } from 'react';
import { SKILLS, EXPERIENCES, PROJECTS, Icons } from './constants';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-3 glass-card shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold font-mono tracking-tighter">
          <span className="gradient-text">SK</span>
        </a>
        
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button className="px-5 py-2.5 bg-brand-primary/10 border border-brand-primary/50 text-brand-primary rounded-full text-sm font-semibold hover:bg-brand-primary/20 transition-all">
            Resume
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] pointer-events-none animate-float"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px] pointer-events-none animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-mono text-brand-primary">Hi, I'm Sunil Kumar</h2>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              Building Scalable <br />
              <span className="gradient-text">Systems.</span>
            </h1>
            <p className="text-2xl font-semibold text-slate-400">
              Backend Engineer | DevOps | Cloud Enthusiast
            </p>
            <p className="text-slate-500 max-w-lg leading-relaxed">
              B.Tech CSE, IIT Bhilai | Architecting secure, efficient, and cloud-ready infrastructure for the next generation of applications.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-4 bg-white text-brand-dark rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-4 glass-card rounded-xl font-bold hover:bg-white/5 transition-all flex items-center gap-2">
              Contact Me
            </a>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative glass-card rounded-3xl p-4 overflow-hidden shadow-2xl animate-glow">
            <img 
              src="https://picsum.photos/seed/devops/1000/800" 
              alt="Workstation" 
              className="rounded-2xl opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
          </div>
          
          {/* Floating Icons */}
          <div className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl animate-float">
            <Icons.Server />
          </div>
          <div className="absolute top-1/2 -left-10 glass-card p-4 rounded-2xl animate-float" style={{ animationDelay: '1s' }}>
            <Icons.Cloud />
          </div>
          <div className="absolute bottom-10 -right-6 glass-card p-4 rounded-2xl animate-float" style={{ animationDelay: '3s' }}>
            <Icons.Terminal />
          </div>
        </div>
      </div>
    </section>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="text-center mb-16">
    <h2 className="text-4xl font-bold mb-4">{title}</h2>
    <div className="h-1.5 w-20 bg-brand-primary mx-auto rounded-full mb-6"></div>
    {subtitle && <p className="text-slate-400 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">Passionate about efficient infrastructure and clean code.</h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                As a Computer Science student at <strong>IIT Bhilai</strong>, I bridge the gap between complex backend architectures and seamless DevOps deployments. I thrive on solving distributed systems problems and optimizing CI/CD pipelines.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Icons.Github /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Icons.Linkedin /></a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'IIT Bhilai Student', desc: 'B.Tech CSE Class of 2027' },
                { title: 'Backend Expert', desc: 'Node.js, MongoDB, SQL' },
                { title: 'DevOps Focused', desc: 'Docker, AWS, Actions' },
                { title: 'Problem Solver', desc: 'Active Open Source Contributor' }
              ].map((card, i) => (
                <div key={i} className="glass-card p-6 rounded-2xl hover:border-brand-primary/50 transition-all hover:translate-y-[-4px]">
                  <h4 className="font-bold text-white mb-2">{card.title}</h4>
                  <p className="text-sm text-slate-500">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-brand-navy/30">
        <div className="container mx-auto px-6">
          <SectionHeading title="Technical Arsenal" subtitle="A curated collection of tools and technologies I use to build production-ready systems." />
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SKILLS.map((cat, i) => (
              <div key={i} className="glass-card p-8 rounded-3xl hover:border-brand-primary transition-all group">
                <div className="mb-6 p-3 bg-brand-primary/10 rounded-xl w-fit group-hover:bg-brand-primary/20 transition-all">
                  {cat.icon === 'code' && <Icons.Code />}
                  {cat.icon === 'server' && <Icons.Server />}
                  {cat.icon === 'cloud' && <Icons.Cloud />}
                  {cat.icon === 'layout' && <Icons.Layout />}
                  {cat.icon === 'terminal' && <Icons.Terminal />}
                </div>
                <h4 className="text-xl font-bold mb-4">{cat.title}</h4>
                <ul className="space-y-2">
                  {cat.skills.map((skill, si) => (
                    <li key={si} className="text-slate-400 flex items-center gap-2">
                      <span className="w-1 h-1 bg-brand-primary rounded-full"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24">
        <div className="container mx-auto px-6">
          <SectionHeading title="Work History" />
          <div className="max-w-4xl mx-auto space-y-12">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="relative pl-8 border-l-2 border-brand-primary/30 last:border-0 pb-12">
                <div className="absolute left-[-9px] top-0 w-4 h-4 bg-brand-primary rounded-full border-4 border-brand-dark shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                <div className="glass-card p-8 rounded-3xl">
                  <div className="flex flex-wrap justify-between items-start mb-6 gap-4">
                    <div>
                      <h3 className="text-2xl font-bold">{exp.role}</h3>
                      <p className="text-brand-primary font-semibold">{exp.company}</p>
                    </div>
                    <span className="px-4 py-1.5 bg-brand-navy rounded-full text-sm font-medium border border-white/10">{exp.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {exp.points.map((point, pi) => (
                      <li key={pi} className="text-slate-400 flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-brand-primary rounded-full flex-shrink-0"></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-brand-navy/30">
        <div className="container mx-auto px-6">
          <SectionHeading title="Featured Projects" subtitle="From concept to deployment, here are some of the systems I've architected." />
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, i) => (
              <div key={i} className="group glass-card rounded-3xl overflow-hidden hover:border-brand-primary transition-all">
                <div className="aspect-video overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80" />
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, ti) => (
                      <span key={ti} className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono text-brand-primary">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-slate-400 mb-6">{project.description}</p>
                  <div className="flex gap-4">
                    <a href={project.github} className="flex items-center gap-2 text-sm font-bold hover:text-brand-primary transition-colors">
                      <Icons.Github /> GitHub
                    </a>
                    {project.demo && (
                      <a href={project.demo} className="flex items-center gap-2 text-sm font-bold hover:text-brand-primary transition-colors">
                        <Icons.ExternalLink /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Resume */}
      <section className="py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div id="education">
            <h3 className="text-3xl font-bold mb-8">Education</h3>
            <div className="glass-card p-8 rounded-3xl border-l-4 border-brand-primary">
              <h4 className="text-xl font-bold">B.Tech in Computer Science</h4>
              <p className="text-brand-primary font-semibold mb-4">Indian Institute of Technology (IIT) Bhilai</p>
              <div className="flex justify-between text-slate-400 mb-6">
                <span>2023 – 2027 (Expected)</span>
              </div>
              <div className="space-y-4">
                <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Focus Areas</p>
                <div className="flex flex-wrap gap-2">
                  {['DSA', 'Operating Systems', 'DBMS', 'Computer Networks', 'Backend Systems'].map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-brand-navy rounded-lg text-xs border border-white/5">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-center items-center md:items-start space-y-8">
            <h3 className="text-3xl font-bold">Resume</h3>
            <div className="glass-card p-8 rounded-3xl w-full text-center md:text-left animate-glow">
              <h4 className="text-2xl font-bold mb-2">Want to know more?</h4>
              <p className="text-slate-400 mb-8">Download my full resume for a deep dive into my professional journey.</p>
              <button className="px-8 py-4 bg-brand-primary text-white rounded-2xl font-bold hover:bg-brand-primary/80 transition-all flex items-center justify-center gap-3 w-full md:w-fit">
                <Icons.Download /> Download PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-brand-navy/30">
        <div className="container mx-auto px-6">
          <SectionHeading title="Get In Touch" subtitle="Whether it's a project inquiry or just a tech chat, my inbox is always open." />
          <div className="max-w-xl mx-auto glass-card p-10 rounded-3xl shadow-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Name</label>
                  <input type="text" className="w-full bg-brand-dark/50 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Email</label>
                  <input type="email" className="w-full bg-brand-dark/50 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Message</label>
                <textarea rows={4} className="w-full bg-brand-dark/50 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-all resize-none"></textarea>
              </div>
              <button className="w-full py-4 bg-brand-primary rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all">
                Send Message
              </button>
            </form>
          </div>
          
          <div className="mt-12 flex justify-center gap-8">
             <a href="#" className="p-4 glass-card rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white"><Icons.Github /></a>
             <a href="#" className="p-4 glass-card rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white"><Icons.Linkedin /></a>
             <a href="mailto:sunil@example.com" className="p-4 glass-card rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
             </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-brand-dark">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 font-medium">
            &copy; 2026 Sunil Kumar. Built with passion & code.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
