import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  CircleUserRound,
  Code2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Globe2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
  UsersRound,
  X,
} from 'lucide-react';
import { useState } from 'react';

const resumeContent = {
  name: 'TAMIL SELVAM S.',
  title: 'CYBERSECURITY | INFORMATION SECURITY',
  location: 'Chennai, Tamil Nadu, India',
  email: 'tamilselvamtnschools@gmail.com',
  profile: 'Mathematics and Computer Science student with a focused interest in cybersecurity and information security. Building foundational knowledge through cybersecurity, AI, data science, and critical-thinking coursework, alongside practical experience in community-based fieldwork. Strong interest in ethical hacking, digital security, problem solving, and continuous technical learning. Seeking opportunities to develop practical cybersecurity skills and contribute to secure digital environments.',
  education: {
    institution: 'Centre for Academic Excellence, Chennai',
    qualification: 'Class XII — Mathematics & Computer Science',
    board: 'Tamil Nadu State Board',
    score: '95%',
  },
  coreSkills: [
    'Cybersecurity Fundamentals',
    'Cybersecurity Awareness',
    'Computer Fundamentals',
    'Problem Solving',
    'Critical Thinking',
    'Research & Information Gathering',
    'Communication',
    'Teamwork',
  ],
  relevantLearning: [
    'Introduction to Cybersecurity Awareness',
    'AI for Beginners — HP LIFE',
    'Data Science & Analytics — HP LIFE',
    'Critical Thinking in the AI Era',
  ],
  experience: {
    role: 'Thozhamai — NGO Internship',
    period: 'Jul 2026 – Dec 2026 | 6 Months',
    details: [
      'Participated in community-focused field activities involving engagement with people from underserved communities.',
      'Supported a structured identity survey examining challenges faced by school students and adults in the community.',
      'Developed practical experience in communication, observation, teamwork, field research, and community interaction.',
    ],
  },
  activities: [
    { title: 'Math Quiz — Tamil Nadu Model Schools', detail: 'Jan 2026 — Participated in puzzle-solving activities requiring logical reasoning and problem solving.' },
    { title: 'National Student Paryavaran Competition', detail: 'Government of India.' },
    { title: 'Robotics Competition', detail: 'Regional Robotics Development.' },
    { title: 'Beach Cleaning & PULAM', detail: 'Participated in community and environmental activities during 2026.' },
  ],
  languages: 'Tamil, English',
  interests: 'Cybersecurity, Technology, Travelling, Art',
};

function openResumePrint() {
  const r = resumeContent;
  const win = window.open('', '_blank');
  if (!win) return;
  win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${r.name} — Resume</title><style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Segoe UI',system-ui,sans-serif;background:#f0f4f8;color:#1a2b42;padding:40px 20px}
  .page{max-width:760px;margin:0 auto;background:#fff;border-radius:12px;box-shadow:0 8px 30px rgba(30,80,160,.12);overflow:hidden}
  .header{background:linear-gradient(135deg,#1674e2,#2b88e4);color:#fff;padding:36px 40px}
  .header h1{font-size:26px;letter-spacing:.04em;margin-bottom:6px}
  .header .title{font-size:13px;font-weight:600;opacity:.92;letter-spacing:.05em}
  .header .meta{display:flex;gap:20px;margin-top:14px;font-size:11px;opacity:.88}
  .header .meta span{display:inline-flex;align-items:center;gap:5px}
  .body{padding:32px 40px}
  .section{margin-bottom:26px}
  .section h2{font-size:14px;color:#1674e2;text-transform:uppercase;letter-spacing:.06em;padding-bottom:7px;border-bottom:2px solid #e6f0fb;margin-bottom:13px}
  .section p{font-size:12px;line-height:1.7;color:#4a6280}
  .edu-grid{display:flex;justify-content:space-between;align-items:flex-start}
  .edu-grid h3{font-size:13px;color:#204e78;margin-bottom:4px}
  .edu-grid .qual{font-size:12px;color:#4a6280;margin-bottom:3px}
  .edu-grid .board{font-size:11px;color:#7d97ad}
  .edu-grid .score{font-size:20px;font-weight:700;color:#1674e2}
  .skills{display:grid;grid-template-columns:1fr 1fr;gap:6px 20px}
  .skills li{list-style:none;font-size:12px;color:#4a6280;padding:4px 0;border-bottom:1px solid #f0f5fa}
  .skills li::before{content:'▸ ';color:#2b88e4}
  .learning{list-style:none}
  .learning li{font-size:12px;color:#4a6280;padding:5px 0;border-bottom:1px solid #f0f5fa}
  .learning li::before{content:'▸ ';color:#2b88e4}
  .exp h3{font-size:13px;color:#204e78;margin-bottom:3px}
  .exp .period{font-size:11px;color:#1674e2;font-weight:600;margin-bottom:8px}
  .exp ul{list-style:none}
  .exp li{font-size:12px;color:#4a6280;line-height:1.6;padding:3px 0 3px 16px;position:relative}
  .exp li::before{content:'•';position:absolute;left:0;color:#2b88e4;font-weight:700}
  .act{margin-bottom:10px}
  .act h3{font-size:12px;color:#204e78;margin-bottom:2px}
  .act p{font-size:11px;color:#7d97ad}
  .additional{display:flex;gap:40px}
  .additional div h3{font-size:12px;color:#204e78;margin-bottom:4px}
  .additional div p{font-size:12px;color:#4a6280}
  @media print{body{padding:0;background:#fff}.page{box-shadow:none;border-radius:0;max-width:100%}}
  </style></head><body>
  <div class="page">
    <div class="header">
      <h1>${r.name}</h1>
      <div class="title">${r.title}</div>
      <div class="meta"><span>${r.location}</span><span>${r.email}</span></div>
    </div>
    <div class="body">
      <div class="section"><h2>Profile</h2><p>${r.profile}</p></div>
      <div class="section"><h2>Education</h2><div class="edu-grid"><div><h3>${r.education.institution}</h3><div class="qual">${r.education.qualification}</div><div class="board">${r.education.board}</div></div><div class="score">${r.education.score}</div></div></div>
      <div class="section"><h2>Core Skills</h2><ul class="skills">${r.coreSkills.map(s=>`<li>${s}</li>`).join('')}</ul></div>
      <div class="section"><h2>Relevant Learning</h2><ul class="learning">${r.relevantLearning.map(l=>`<li>${l}</li>`).join('')}</ul></div>
      <div class="section exp"><h2>Experience</h2><h3>${r.experience.role}</h3><div class="period">${r.experience.period}</div><ul>${r.experience.details.map(d=>`<li>${d}</li>`).join('')}</ul></div>
      <div class="section"><h2>Selected Activities &amp; Achievements</h2>${r.activities.map(a=>`<div class="act"><h3>${a.title}</h3><p>${a.detail}</p></div>`).join('')}</div>
      <div class="section additional"><div><h3>Languages</h3><p>${r.languages}</p></div><div><h3>Interests</h3><p>${r.interests}</p></div></div>
    </div>
  </div>
  <script>window.onload=function(){setTimeout(function(){window.print()},400)}</script>
  </body></html>`);
  win.document.close();
}

function openResumeView() {
  const r = resumeContent;
  const win = window.open('', '_blank');
  if (!win) return;
  win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${r.name} — Resume</title><style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Segoe UI',system-ui,sans-serif;background:#f0f4f8;color:#1a2b42;padding:40px 20px}
  .page{max-width:760px;margin:0 auto;background:#fff;border-radius:12px;box-shadow:0 8px 30px rgba(30,80,160,.12);overflow:hidden}
  .header{background:linear-gradient(135deg,#1674e2,#2b88e4);color:#fff;padding:36px 40px}
  .header h1{font-size:26px;letter-spacing:.04em;margin-bottom:6px}
  .header .title{font-size:13px;font-weight:600;opacity:.92;letter-spacing:.05em}
  .header .meta{display:flex;gap:20px;margin-top:14px;font-size:11px;opacity:.88}
  .header .meta span{display:inline-flex;align-items:center;gap:5px}
  .body{padding:32px 40px}
  .section{margin-bottom:26px}
  .section h2{font-size:14px;color:#1674e2;text-transform:uppercase;letter-spacing:.06em;padding-bottom:7px;border-bottom:2px solid #e6f0fb;margin-bottom:13px}
  .section p{font-size:12px;line-height:1.7;color:#4a6280}
  .edu-grid{display:flex;justify-content:space-between;align-items:flex-start}
  .edu-grid h3{font-size:13px;color:#204e78;margin-bottom:4px}
  .edu-grid .qual{font-size:12px;color:#4a6280;margin-bottom:3px}
  .edu-grid .board{font-size:11px;color:#7d97ad}
  .edu-grid .score{font-size:20px;font-weight:700;color:#1674e2}
  .skills{display:grid;grid-template-columns:1fr 1fr;gap:6px 20px}
  .skills li{list-style:none;font-size:12px;color:#4a6280;padding:4px 0;border-bottom:1px solid #f0f5fa}
  .skills li::before{content:'▸ ';color:#2b88e4}
  .learning{list-style:none}
  .learning li{font-size:12px;color:#4a6280;padding:5px 0;border-bottom:1px solid #f0f5fa}
  .learning li::before{content:'▸ ';color:#2b88e4}
  .exp h3{font-size:13px;color:#204e78;margin-bottom:3px}
  .exp .period{font-size:11px;color:#1674e2;font-weight:600;margin-bottom:8px}
  .exp ul{list-style:none}
  .exp li{font-size:12px;color:#4a6280;line-height:1.6;padding:3px 0 3px 16px;position:relative}
  .exp li::before{content:'•';position:absolute;left:0;color:#2b88e4;font-weight:700}
  .act{margin-bottom:10px}
  .act h3{font-size:12px;color:#204e78;margin-bottom:2px}
  .act p{font-size:11px;color:#7d97ad}
  .additional{display:flex;gap:40px}
  .additional div h3{font-size:12px;color:#204e78;margin-bottom:4px}
  .additional div p{font-size:12px;color:#4a6280}
  </style></head><body>
  <div class="page">
    <div class="header">
      <h1>${r.name}</h1>
      <div class="title">${r.title}</div>
      <div class="meta"><span>${r.location}</span><span>${r.email}</span></div>
    </div>
    <div class="body">
      <div class="section"><h2>Profile</h2><p>${r.profile}</p></div>
      <div class="section"><h2>Education</h2><div class="edu-grid"><div><h3>${r.education.institution}</h3><div class="qual">${r.education.qualification}</div><div class="board">${r.education.board}</div></div><div class="score">${r.education.score}</div></div></div>
      <div class="section"><h2>Core Skills</h2><ul class="skills">${r.coreSkills.map(s=>`<li>${s}</li>`).join('')}</ul></div>
      <div class="section"><h2>Relevant Learning</h2><ul class="learning">${r.relevantLearning.map(l=>`<li>${l}</li>`).join('')}</ul></div>
      <div class="section exp"><h2>Experience</h2><h3>${r.experience.role}</h3><div class="period">${r.experience.period}</div><ul>${r.experience.details.map(d=>`<li>${d}</li>`).join('')}</ul></div>
      <div class="section"><h2>Selected Activities &amp; Achievements</h2>${r.activities.map(a=>`<div class="act"><h3>${a.title}</h3><p>${a.detail}</p></div>`).join('')}</div>
      <div class="section additional"><div><h3>Languages</h3><p>${r.languages}</p></div><div><h3>Interests</h3><p>${r.interests}</p></div></div>
    </div>
  </div>
  </body></html>`);
  win.document.close();
}

type Icon = typeof ShieldCheck;

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Courses', 'Education', 'Achievements', 'Experience', 'Activities', 'Documents', 'Resume', 'Contact'];

const skillGroups: { title: string; icon: Icon; items: string[] }[] = [
  { title: 'Cybersecurity', icon: ShieldCheck, items: ['Career interest'] },
  { title: 'Problem Solving', icon: Code2, items: ['Problem Solving'] },
  { title: 'Communication', icon: MessageCircle, items: ['Tamil & English', 'Story Telling'] },
  { title: 'Social Impact', icon: UsersRound, items: ['Travelling', 'Cooking', 'Community Work'] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => scrollTo('home')}>
          <span className="brand-mark"><ShieldCheck size={20} strokeWidth={2.5} /></span>
          <span><strong>TAMIL SELVAM</strong><small>PORTFOLIO</small></span>
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map((item, index) => <a key={item} className={index === 0 ? 'active' : ''} href={`#${item.toLowerCase()}`} onClick={() => scrollTo(item)}>{item}</a>)}
        </nav>
        <button className="theme-button" aria-label="Toggle theme"><span>☼</span></button>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Hello, I&apos;m</div>
            <h1>Tamil <span>Selvam</span></h1>
            <p className="hero-role">Cybersecurity Student</p>
            <p className="hero-intro">A curious and motivated student passionate about technology, engineering, and design. Exploring ideas, building skills, and turning creative concepts into practical solutions.</p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => scrollTo('projects')}>View My Projects <ArrowUpRight size={16} /></button>
              <a className="button outline" href="mailto:tamilselvamtnschools@gmail.com?subject=Tamil%20Selvam%20Resume%20Request"><Download size={16} /> Download Resume</a>
            </div>
            <div className="social-links"><a href="mailto:tamilselvamtnschools@gmail.com" aria-label="Email"><Mail size={16} /></a><a href="https://www.linkedin.com/in/tamil-selvam-37a93143b" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a><a href="https://github.com/tamilselvamtnschools-dev" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a><a href="https://www.instagram.com/itz_me_urban._.prince.12/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a></div>
          </div>
          <div className="hero-art" aria-label="Abstract cybersecurity illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="code-window"><div className="window-bar"><i /><i /><i /></div><div className="code-lines"><b>&gt; secure_future.exe</b><span>access: <em>learning_mode</em></span><span>skills: <em>growing_daily</em></span><span>status: <strong>ready_to_build</strong></span></div></div>
            <div className="shield-illustration"><ShieldCheck size={108} strokeWidth={1.2} /></div>
            <div className="floating-tag tag-top"><Sparkles size={14} /> Curiosity</div><div className="floating-tag tag-bottom"><CheckCircle2 size={14} /> Keep learning</div>
          </div>
        </section>

        <div className="quick-strip section-wrap"><div><ShieldCheck /><span><b>Cybersecurity</b><small>Protecting Digital Worlds</small></span></div><div><Globe2 /><span><b>Technology</b><small>Building Better Ideas</small></span></div><div><Code2 /><span><b>Problem Solving</b><small>Finding Smart Solutions</small></span></div><div><BookOpen /><span><b>Continuous Learning</b><small>Better Every Day</small></span></div></div>

        <section id="about" className="content-section section-wrap">
          <div className="section-heading"><p className="kicker">Get to know me better</p><h2>About <span>Me</span></h2></div>
          <div className="about-grid"><div className="profile-card"><div className="profile-avatar"><CircleUserRound size={88} /></div><h3>Tamil Selvam</h3><p>Cybersecurity Student</p><div className="profile-chip"><MapPin size={14} /> Chennai, India</div></div><div className="about-copy"><p className="lead">I&apos;m a passionate and dedicated student with a strong interest in technology, problem solving, and digital security.</p><p>I enjoy exploring new ideas, learning new skills, and building solutions for real-world challenges. My goal is to grow into a cybersecurity professional who creates safer, more thoughtful digital experiences.</p><div className="stats"><div><strong>XII</strong><span>Current class</span></div><div><strong>2</strong><span>Languages</span></div><div><strong>Chennai</strong><span>City</span></div><div><strong>Maths</strong><span>Study group</span></div></div></div><aside className="facts-card"><h3>Quick Facts</h3><p><MapPin /> Chennai, India</p><p><BookOpen /> Class XII JA2</p><p><Sparkles /> Travelling & Cooking</p><p><Globe2 /> Tamil & English</p><p><Mail /> Open for opportunities</p></aside></div>
        </section>

        <section id="skills" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">Technologies and tools I work with</p><h2>My <span>Skills</span></h2></div><div className="skill-grid">{skillGroups.map(({ title, icon: SkillIcon, items }) => <article className="skill-card" key={title}><div className="skill-icon"><SkillIcon size={20} /></div><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div><div className="progress-panel"><div><strong>Learning progress</strong><span>Always improving, one skill at a time.</span></div><div className="progress-row"><span>Cybersecurity</span><div><i style={{ width: '72%' }} /></div><b>72%</b></div><div className="progress-row"><span>Problem solving</span><div><i style={{ width: '86%' }} /></div><b>86%</b></div><div className="progress-row"><span>Communication</span><div><i style={{ width: '68%' }} /></div><b>68%</b></div></div></section>

        <section id="projects" className="content-section section-wrap"><div className="section-heading"><p className="kicker">A few things I&apos;ve been involved in</p><h2>My <span>Projects</span></h2></div><div className="project-card"><div className="project-symbol"><UsersRound size={28} /></div><div><p className="project-label">Community initiative</p><h3>Social Activities</h3><p>Taking part in activities that make a positive difference in the community, including beach cleaning and supporting the development of slum area people through my internship.</p><div className="project-tags"><span>Community</span><span>Teamwork</span><span>Leadership</span></div></div><ArrowUpRight className="project-arrow" size={22} /></div><div className="internship-card"><div className="internship-icon"><BriefcaseBusiness size={23} /></div><div><p className="project-label">Training & internship</p><h3>THOZHAMAI · Non Government Organization</h3><p>18 July 2026 — 20 December 2026 <span className="dot-separator">·</span> 6 months</p><span className="internship-note">Skill learned: Development of slum area people</span></div><CheckCircle2 className="verified" size={22} /></div></section>


        <section id="courses" className="content-section section-wrap"><div className="section-heading"><p className="kicker">Learning never stops</p><h2>My <span>Courses</span></h2></div><div className="course-list"><div><BookOpen /><span><b>Data Science & Analytics</b><small>HP LIFE</small></span><a href="https://drive.google.com/open?id=1i3ngkBqb7L2VQD9JU00c2aLluiuXUonn" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div><div><Sparkles /><span><b>AI for Beginners</b><small>HP LIFE</small></span><a href="https://drive.google.com/open?id=120-mNHZTPMN36j8R0moo92TWzauIcyoq" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div><div><ShieldCheck /><span><b>Introduction to Cybersecurity Awareness</b><small>Course</small></span><a href="https://drive.google.com/open?id=1C3bp7D6CWScbcCRJzV-pD1WvtnsxTAIL" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div><div><Code2 /><span><b>Critical Thinking in the AI Era</b><small>Course</small></span><a href="https://drive.google.com/open?id=1i3ngkBqb7L2VQD9JU00c2aLluiuXUonn" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div></div></section>

        <section id="education" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">My academic journey</p><h2>My <span>Education</span></h2></div><div className="education-layout"><div className="timeline"><div><span className="timeline-dot" /><small>Currently studying</small><h3>Class XII JA2</h3><p>Centre of Academic Excellence</p><em>Mathematics & Computer Science</em></div><div><span className="timeline-dot" /><small>School</small><h3>Centre of Academic Excellence</h3><p>Building a strong foundation for the future</p><em>Chennai, India</em></div></div><div className="quote-card"><Sparkles size={25} /><p>“Small steps build big dreams.”</p><span>Tamil Selvam</span></div></div></section>

        <section id="achievements" className="content-section section-wrap"><div className="section-heading"><p className="kicker">Milestones I&apos;m proud of</p><h2>My <span>Achievements</span></h2></div><div className="achievement-grid"><div><Trophy /><span><b>MATH QUIZ</b><small>Solved puzzles · Tamil Nadu Model Schools · 12 Jan 2026</small></span></div><div><Award /><span><b>Government of India</b><small>National Student Paryavaran competition certificate</small></span></div><div><Palette /><span><b>Story Telling</b><small>Pulam participation certificate</small></span></div><div><Code2 /><span><b>TIPL Computer Competition</b><small>Certificate of participation</small></span></div></div></section>

        <section id="experience" className="content-section section-wrap"><div className="section-heading"><p className="kicker">Training and professional experience</p><h2>My <span>Experience</span></h2></div><div className="internship-card"><div className="internship-icon"><BriefcaseBusiness size={23} /></div><div><p className="project-label">Social Development Internship</p><h3>THOZHAMAI</h3><p>Non-Governmental Organization (NGO) · 18 July 2026 – 20 December 2026 · Approximately 6 months</p><span className="internship-note">Area: Community and Social Development</span><p className="experience-copy">Participated in activities focused on supporting and contributing to the development and welfare of people living in underserved/slum communities.</p><a className="inline-link" href="mailto:tamilselvamtnschools@gmail.com?subject=Internship%20Certificate%20Request">Internship Certificate: Add Certificate <ExternalLink size={13} /></a></div></div></section><section id="activities" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">Community and extracurricular involvement</p><h2>My <span>Activities</span></h2></div><div className="achievement-grid"><div><UsersRound /><span><b>Beach Cleaning</b><small>26 September 2026</small></span></div><div><UsersRound /><span><b>PULAM</b><small>15–16 August 2026</small></span></div><div><Palette /><span><b>Art</b><small>Extracurricular activity</small></span></div></div></section><section id="documents" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">Important files and resources</p><h2>My <span>Documents</span></h2></div><div className="documents-card"><div><FileText /><span><b>Resume / CV</b><small>Available by email request</small></span><a href="mailto:tamilselvamtnschools@gmail.com?subject=Tamil%20Selvam%20Resume%20Request">Request <ExternalLink size={13} /></a></div><div><BookOpen /><span><b>Courses</b><small>Data Science, AI, Cybersecurity and more</small></span><a href="#courses" onClick={() => scrollTo('courses')}>View <ArrowUpRight size={13} /></a></div><div><BriefcaseBusiness /><span><b>Internship details</b><small>THOZHAMAI · July to December 2026</small></span><a href="#projects" onClick={() => scrollTo('projects')}>View <ArrowUpRight size={13} /></a></div></div></section>

        <section id="resume" className="content-section section-wrap"><div className="section-heading"><p className="kicker">Professional resume</p><h2>My <span>Resume</span></h2></div><div className="resume-sheet"><div className="resume-sheet-header"><div className="resume-sheet-name"><h3>{resumeContent.name}</h3><small>{resumeContent.title}</small></div><div className="resume-sheet-contact"><span><MapPin size={12} /> {resumeContent.location}</span><span><Mail size={12} /> {resumeContent.email}</span></div></div><div className="resume-sheet-body"><div className="resume-block"><h4>Profile</h4><p>{resumeContent.profile}</p></div><div className="resume-block"><h4>Education</h4><div className="resume-edu"><div><strong>{resumeContent.education.institution}</strong><small>{resumeContent.education.qualification}</small><small>{resumeContent.education.board}</small></div><span className="resume-score">{resumeContent.education.score}</span></div></div><div className="resume-block"><h4>Core Skills</h4><div className="resume-skill-tags">{resumeContent.coreSkills.map(skill => <span key={skill}>{skill}</span>)}</div></div><div className="resume-block"><h4>Relevant Learning</h4><ul className="resume-list">{resumeContent.relevantLearning.map(item => <li key={item}>{item}</li>)}</ul></div><div className="resume-block"><h4>Experience</h4><div className="resume-exp"><strong>{resumeContent.experience.role}</strong><small>{resumeContent.experience.period}</small><ul className="resume-list">{resumeContent.experience.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div></div><div className="resume-block"><h4>Selected Activities &amp; Achievements</h4><div className="resume-activities">{resumeContent.activities.map(activity => <div key={activity.title}><strong>{activity.title}</strong><small>{activity.detail}</small></div>)}</div></div><div className="resume-block resume-additional"><div><h4>Languages</h4><p>{resumeContent.languages}</p></div><div><h4>Interests</h4><p>{resumeContent.interests}</p></div></div></div></div><div className="resume-actions"><button className="button primary" onClick={openResumeView}><Eye size={16} /> View Resume</button><button className="button outline" onClick={openResumePrint}><Download size={16} /> Download Resume</button></div></section><section id="contact" className="contact-section section-wrap"><div className="contact-copy"><p className="kicker">Let&apos;s connect</p><h2>Let&apos;s <span>Connect</span></h2><p>Have a project, opportunity, or collaboration in mind? Feel free to connect with me.</p><a className="button primary" href="mailto:tamilselvamtnschools@gmail.com">Get in touch <ArrowUpRight size={16} /></a></div><div className="contact-details"><p><Mail size={18} /><span><small>Email</small><a href="mailto:tamilselvamtnschools@gmail.com">tamilselvamtnschools@gmail.com</a></span></p><p><Phone size={18} /><span><small>Location</small><b>Chennai, Tamil Nadu, India</b></span></p><p><Globe2 size={18} /><span><small>Languages</small><b>Tamil · English</b></span></p></div><div className="connect-grid"><a className="connect-card linkedin" href="https://www.linkedin.com/in/tamil-selvam-37a93143b" target="_blank" rel="noreferrer"><span className="connect-icon"><Linkedin size={22} /></span><span className="connect-copy"><b>LinkedIn</b><small>Professional Profile</small></span><span className="connect-action">Connect on LinkedIn <ArrowUpRight size={14} /></span></a><a className="connect-card github" href="https://github.com/tamilselvamtnschools-dev" target="_blank" rel="noreferrer"><span className="connect-icon"><Github size={22} /></span><span className="connect-copy"><b>GitHub</b><small>Projects &amp; Code</small></span><span className="connect-action">View GitHub <ArrowUpRight size={14} /></span></a><a className="connect-card instagram" href="https://www.instagram.com/itz_me_urban._.prince.12/" target="_blank" rel="noreferrer"><span className="connect-icon"><Instagram size={22} /></span><span className="connect-copy"><b>Instagram</b><small>Personal &amp; Creative</small></span><span className="connect-action">Follow on Instagram <ArrowUpRight size={14} /></span></a></div></section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark"><ShieldCheck size={18} /></span><span><strong>TAMIL SELVAM</strong><small>PORTFOLIO</small></span></a><span>Designed with curiosity · © 2026 Tamil Selvam</span><a href="#home" className="back-top">Back to top <ChevronDown size={15} className="rotate" /></a></footer>
    </div>
  );
}

export default App;
