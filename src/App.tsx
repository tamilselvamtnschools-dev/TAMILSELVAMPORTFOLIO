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

type Icon = typeof ShieldCheck;

type Certificate = {
  title: string;
  provider: string;
  detail: string;
  tone: string;
  url: string;
  preview: string;
};

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Courses', 'Education', 'Achievements', 'Experience', 'Activities', 'Documents', 'Resume', 'Contact'];

const skillGroups: { title: string; icon: Icon; items: string[] }[] = [
  { title: 'Cybersecurity', icon: ShieldCheck, items: ['Career interest'] },
  { title: 'Problem Solving', icon: Code2, items: ['Problem Solving'] },
  { title: 'Communication', icon: MessageCircle, items: ['Tamil & English', 'Story Telling'] },
  { title: 'Social Impact', icon: UsersRound, items: ['Travelling', 'Cooking', 'Community Work'] },
];

const certificates: Certificate[] = [
  { title: 'Certificate 1', provider: 'Google Drive', detail: 'Certificate document', tone: 'blue', url: 'https://drive.google.com/file/d/120-mNHZTPMN36j8R0moo92TWzauIcyoq/view?usp=sharing', preview: 'https://drive.google.com/file/d/120-mNHZTPMN36j8R0moo92TWzauIcyoq/preview' },
  { title: 'Certificate 2', provider: 'Google Drive', detail: 'Certificate document', tone: 'gold', url: 'https://drive.google.com/file/d/1C3bp7D6CWScbcCRJzV-pD1WvtnsxTAIL/view?usp=sharing', preview: 'https://drive.google.com/file/d/1C3bp7D6CWScbcCRJzV-pD1WvtnsxTAIL/preview' },
  { title: 'Certificate 3', provider: 'Google Drive', detail: 'Certificate document', tone: 'mint', url: 'https://drive.google.com/file/d/1WUKeswffsKTbGODlJmdD4zGmqF4GIAkR/view?usp=sharing', preview: 'https://drive.google.com/file/d/1WUKeswffsKTbGODlJmdD4zGmqF4GIAkR/preview' },
  { title: 'Certificate 4', provider: 'Google Drive', detail: 'Certificate document', tone: 'peach', url: 'https://drive.google.com/file/d/1i3ngkBqb7L2VQD9JU00c2aLluiuXUonn/view?usp=sharing', preview: 'https://drive.google.com/file/d/1i3ngkBqb7L2VQD9JU00c2aLluiuXUonn/preview' },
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

        <section id="certifications" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">Courses and learning milestones</p><h2>My <span>Certificates</span></h2></div><div className="certificate-grid">{certificates.map(certificate => <article className="certificate-card" key={certificate.title}><div className={`certificate-preview ${certificate.tone}`}><iframe className="drive-preview" src={certificate.preview} title={`${certificate.title} preview`} loading="lazy" /><div className="preview-fallback"><Award size={26} /><span>Certificate preview</span></div></div><div className="certificate-info"><h3>{certificate.title}</h3><p>{certificate.provider} · {certificate.detail}</p><a href={certificate.url} target="_blank" rel="noreferrer"><FileText size={14} /> View Certificate <ExternalLink size={13} /></a></div></article>)}</div><p className="certificate-footnote">Select any certificate to open its document in a new tab.</p></section>

        <section id="courses" className="content-section section-wrap"><div className="section-heading"><p className="kicker">Learning never stops</p><h2>My <span>Courses</span></h2></div><div className="course-list"><div><BookOpen /><span><b>Data Science & Analytics</b><small>HP LIFE</small></span><a href="https://drive.google.com/open?id=1i3ngkBqb7L2VQD9JU00c2aLluiuXUonn" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div><div><Sparkles /><span><b>AI for Beginners</b><small>HP LIFE</small></span><a href="https://drive.google.com/open?id=120-mNHZTPMN36j8R0moo92TWzauIcyoq" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div><div><ShieldCheck /><span><b>Introduction to Cybersecurity Awareness</b><small>Course</small></span><a href="https://drive.google.com/open?id=1C3bp7D6CWScbcCRJzV-pD1WvtnsxTAIL" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div><div><Code2 /><span><b>Critical Thinking in the AI Era</b><small>Course</small></span><a href="https://drive.google.com/open?id=1i3ngkBqb7L2VQD9JU00c2aLluiuXUonn" target="_blank" rel="noreferrer">Open Certificate <ExternalLink size={13} /></a></div></div></section>

        <section id="education" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">My academic journey</p><h2>My <span>Education</span></h2></div><div className="education-layout"><div className="timeline"><div><span className="timeline-dot" /><small>Currently studying</small><h3>Class XII JA2</h3><p>Centre of Academic Excellence</p><em>Mathematics & Computer Science</em></div><div><span className="timeline-dot" /><small>School</small><h3>Centre of Academic Excellence</h3><p>Building a strong foundation for the future</p><em>Chennai, India</em></div></div><div className="quote-card"><Sparkles size={25} /><p>“Small steps build big dreams.”</p><span>Tamil Selvam</span></div></div></section>

        <section id="achievements" className="content-section section-wrap"><div className="section-heading"><p className="kicker">Milestones I&apos;m proud of</p><h2>My <span>Achievements</span></h2></div><div className="achievement-grid"><div><Trophy /><span><b>MATH QUIZ</b><small>Solved puzzles · Tamil Nadu Model Schools · 12 Jan 2026</small></span></div><div><Award /><span><b>Government of India</b><small>National Student Paryavaran competition certificate</small></span></div><div><Palette /><span><b>Story Telling</b><small>Pulam participation certificate</small></span></div><div><Code2 /><span><b>TIPL Computer Competition</b><small>Certificate of participation</small></span></div></div></section>

        <section id="experience" className="content-section section-wrap"><div className="section-heading"><p className="kicker">Training and professional experience</p><h2>My <span>Experience</span></h2></div><div className="internship-card"><div className="internship-icon"><BriefcaseBusiness size={23} /></div><div><p className="project-label">Social Development Internship</p><h3>THOZHAMAI</h3><p>Non-Governmental Organization (NGO) · 18 July 2026 – 20 December 2026 · Approximately 6 months</p><span className="internship-note">Area: Community and Social Development</span><p className="experience-copy">Participated in activities focused on supporting and contributing to the development and welfare of people living in underserved/slum communities.</p><a className="inline-link" href="mailto:tamilselvamtnschools@gmail.com?subject=Internship%20Certificate%20Request">Internship Certificate: Add Certificate <ExternalLink size={13} /></a></div></div></section><section id="activities" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">Community and extracurricular involvement</p><h2>My <span>Activities</span></h2></div><div className="achievement-grid"><div><UsersRound /><span><b>Beach Cleaning</b><small>26 September 2026</small></span></div><div><UsersRound /><span><b>PULAM</b><small>15–16 August 2026</small></span></div><div><Palette /><span><b>Art</b><small>Extracurricular activity</small></span></div></div></section><section id="documents" className="content-section section-wrap soft-section"><div className="section-heading"><p className="kicker">Important files and resources</p><h2>My <span>Documents</span></h2></div><div className="documents-card"><div><FileText /><span><b>Resume / CV</b><small>Available by email request</small></span><a href="mailto:tamilselvamtnschools@gmail.com?subject=Tamil%20Selvam%20Resume%20Request">Request <ExternalLink size={13} /></a></div><div><Award /><span><b>Course certificates</b><small>Data Science, AI, Cybersecurity and more</small></span><a href="#certifications" onClick={() => scrollTo('certifications')}>View <ArrowUpRight size={13} /></a></div><div><BriefcaseBusiness /><span><b>Internship details</b><small>THOZHAMAI · July to December 2026</small></span><a href="#projects" onClick={() => scrollTo('projects')}>View <ArrowUpRight size={13} /></a></div></div></section>

        <section id="resume" className="content-section section-wrap"><div className="section-heading"><p className="kicker">A concise view of my portfolio</p><h2>My <span>Resume</span></h2></div><div className="documents-card resume-card"><div><CircleUserRound /><span><b>Tamil Selvam</b><small>Class XII JA2 · Cybersecurity career interest</small></span></div><div><BookOpen /><span><b>Education and courses</b><small>Centre of Academic Excellence · HP LIFE courses</small></span></div><div><Award /><span><b>Certificates and achievements</b><small>Certificates, Math Quiz, Pulam and TIPL</small></span></div><div><BriefcaseBusiness /><span><b>Experience and activities</b><small>THOZHAMAI internship · community activities</small></span></div></div><div className="resume-action"><a className="button primary" href="mailto:tamilselvamtnschools@gmail.com?subject=Tamil%20Selvam%20Resume%20Request">Download Resume <Download size={16} /></a></div></section><section id="contact" className="contact-section section-wrap"><div className="contact-copy"><p className="kicker">Let&apos;s connect</p><h2>Let&apos;s <span>Connect</span></h2><p>Have a project, opportunity, or collaboration in mind? Feel free to connect with me.</p><a className="button primary" href="mailto:tamilselvamtnschools@gmail.com">Get in touch <ArrowUpRight size={16} /></a></div><div className="contact-details"><p><Mail size={18} /><span><small>Email</small><a href="mailto:tamilselvamtnschools@gmail.com">tamilselvamtnschools@gmail.com</a></span></p><p><Phone size={18} /><span><small>Location</small><b>Chennai, Tamil Nadu, India</b></span></p><p><Globe2 size={18} /><span><small>Languages</small><b>Tamil · English</b></span></p></div><div className="connect-grid"><a className="connect-card linkedin" href="https://www.linkedin.com/in/tamil-selvam-37a93143b" target="_blank" rel="noreferrer"><span className="connect-icon"><Linkedin size={22} /></span><span className="connect-copy"><b>LinkedIn</b><small>Professional Profile</small></span><span className="connect-action">Connect on LinkedIn <ArrowUpRight size={14} /></span></a><a className="connect-card github" href="https://github.com/tamilselvamtnschools-dev" target="_blank" rel="noreferrer"><span className="connect-icon"><Github size={22} /></span><span className="connect-copy"><b>GitHub</b><small>Projects &amp; Code</small></span><span className="connect-action">View GitHub <ArrowUpRight size={14} /></span></a><a className="connect-card instagram" href="https://www.instagram.com/itz_me_urban._.prince.12/" target="_blank" rel="noreferrer"><span className="connect-icon"><Instagram size={22} /></span><span className="connect-copy"><b>Instagram</b><small>Personal &amp; Creative</small></span><span className="connect-action">Follow on Instagram <ArrowUpRight size={14} /></span></a></div></section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark"><ShieldCheck size={18} /></span><span><strong>TAMIL SELVAM</strong><small>PORTFOLIO</small></span></a><span>Designed with curiosity · © 2026 Tamil Selvam</span><a href="#home" className="back-top">Back to top <ChevronDown size={15} className="rotate" /></a></footer>
    </div>
  );
}

export default App;
