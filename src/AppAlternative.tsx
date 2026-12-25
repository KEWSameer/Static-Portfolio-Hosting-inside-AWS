import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleDot,
  Cloud,
  ExternalLink,
  Github,
  Globe2,
  KeyRound,
  Layers3,
  Linkedin,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  ScrollText,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';

type Icon = LucideIcon;

type PracticeCard = {
  title: string;
  label: string;
  description: string;
  icon: Icon;
  status: string;
};

type Repository = {
  title: string;
  category: string;
  description: string;
  result: string;
  tags: string[];
  icon: Icon;
  href: string;
};

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'AWS architecture', href: '#aws-architecture' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Contact', href: '#contact' },
];

const practiceCards: PracticeCard[] = [
  {
    title: 'Identity & access',
    label: 'Control 01',
    description: 'Learning how least privilege, roles, MFA, and clear access boundaries reduce risk before an incident starts.',
    icon: KeyRound,
    status: 'AWS core practice',
  },
  {
    title: 'Network boundaries',
    label: 'Control 02',
    description: 'Building on VLAN, ACL, VPN, and TCP/IP foundations to reason about trust zones and traffic paths.',
    icon: Network,
    status: 'Foundation complete',
  },
  {
    title: 'Host hardening',
    label: 'Control 03',
    description: 'Using Linux administration, SSH controls, firewall rules, and updates as repeatable security habits.',
    icon: Server,
    status: 'Lab evidence',
  },
  {
    title: 'Detection mindset',
    label: 'Control 04',
    description: 'Practicing how to read logs, packets, and support signals to move from symptoms toward evidence.',
    icon: ShieldAlert,
    status: 'Growing capability',
  },
];

const repositories: Repository[] = [
  {
    title: 'IT Escalation Analysis',
    category: 'Knowledge base',
    description: 'Troubleshooting guides for the support issues escalated most often across VPN, AWS WorkSpaces, Intercom, Backoffice, and login access.',
    result: '155 real escalations documented over 3 months',
    tags: ['Support ops', 'Documentation'],
    icon: ScrollText,
    href: 'https://github.com/KEWSameer/IT-escalation-Analysis',
  },
  {
    title: 'Windows Server Lab',
    category: 'Identity lab',
    description: 'Active Directory home lab with users, groups, NTFS permissions, Group Policy, and a Windows 11 client.',
    result: 'Practiced repeatable identity administration',
    tags: ['AD', 'PowerShell', 'GPO'],
    icon: ShieldCheck,
    href: 'https://github.com/KEWSameer/Windows-Server-Lab',
  },
 {
    title: 'Wireshark Analysis',
    category: 'Evidence lab',
    description: 'HTTP versus HTTPS, TLS handshake analysis, and a malware PCAP investigation tracing an infected Windows host.',
    result: 'Host identity traced through packet evidence',
    tags: ['Wireshark', 'TLS', 'PCAP'],
    icon: CircleDot,
    href: 'https://github.com/KEWSameer/Wireshark-Analysis',
  }, 
  {
    title: 'Inter-VLAN Routing & ACL',
    category: 'Network security',
    description: 'A small office network with Sales, Dev, and HR VLANs, router-on-a-stick routing, and controlled traffic between zones.',
    result: 'Sales-to-HR traffic blocked with an ACL',
    tags: ['Cisco', 'VLANs', 'ACLs'],
    icon: Network,
    href: 'https://github.com/KEWSameer/Inter-VLAN-Routing-and-ACL-in-Cisco-Packet-Tracer',
  },
  
  {
    title: 'Ubuntu Server Hardening Lab',
    category: 'Host security',
    description: 'SSH key login, Fail2ban, UFW firewall, automatic updates, and a Bash process for repeating the hardening work.',
    result: 'Lynis index improved from 61 to 66',
    tags: ['Ubuntu', 'Bash', 'Hardening'],
    icon: LockKeyhole,
    href: 'https://github.com/KEWSameer/Ubuntu-Server-Hardening-Lab',
  }
];

const progressStages = [
  { number: '01', title: 'IT foundations', detail: 'Linux · networking · Python · Git', state: 'complete' },
  { number: '02', title: 'AWS core services', detail: 'IAM · S3 · VPC · monitoring', state: 'active' },
  { number: '03', title: 'Secure project delivery', detail: 'CloudFront · OAC · private S3', state: 'active' },
  { number: '04', title: 'Reproducible infrastructure', detail: 'Terraform · automation · policy', state: 'next' },
  { number: '05', title: 'Cloud security engineer', detail: 'Detection · response · platform security', state: 'target' },
];

function AppAlternative() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="progress-shell">
      <div className="progress-topline">
        <div className="alt-width alt-topline-inner">
          <span><span className="alt-live-dot" /> PRACTICE LOG / CLOUD SECURITY PATH</span>
          <span>PHASE 02 · AWS CORE</span>
        </div>
      </div>

      <header className="alt-header">
        <div className="alt-width alt-header-inner">
          <a className="alt-brand" href="#top" onClick={closeMenu} aria-label="Khalid Ebne Walid Sameer home"><span className="alt-brand-mark"><ShieldCheck size={18} /></span><span>KHALID EBNE WALID SAMEER</span></a>
          <button className="alt-menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <nav className={`alt-nav ${menuOpen ? 'alt-nav-open' : ''}`} aria-label="Portfolio navigation">
            {navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          </nav>
        </div>
      </header>

      <main>
        <section className="alt-hero" id="top">
          <div className="alt-width alt-hero-grid">
            <div className="alt-hero-copy">
              <div className="alt-kicker"><span className="alt-kicker-number">01</span><span>Personal practice log</span></div>
              <h1>Building toward<br /><span>cloud security.</span></h1>
              <p className="alt-hero-lead">I&apos;m Khalid Ebne Walid Sameer — an IT Support professional turning real troubleshooting experience into a disciplined cloud security practice.</p>
              <div className="alt-hero-actions"><a className="alt-button alt-button-primary" href="#projects">Review the evidence <ArrowDownRight size={16} /></a><a className="alt-button alt-button-line" href="#contact">Start a conversation <ArrowUpRight size={15} /></a></div>
              <div className="alt-hero-meta"><span><MapPin size={14} />Bangladesh</span><span><CircleDot size={14} /> Learning in public</span></div>
            </div>

            <div className="progress-dashboard" aria-label="Current cloud security progress">
              <div className="dashboard-header"><span>LEARNING SYSTEM</span><span className="dashboard-signal"><span className="alt-live-dot" /> Active</span></div>
              <div className="dashboard-title"><span className="dashboard-index">02</span><div><span>Current focus</span><strong>AWS core services</strong></div></div>
              <div className="dashboard-track"><div className="dashboard-track-fill" /></div>
              <div className="dashboard-scale"><span>FOUNDATION</span><span>SECURITY ENGINEER</span></div>
              <div className="dashboard-checklist">
                <div className="dashboard-check is-done"><Check size={14} /><span>IT foundations documented</span><b>done</b></div>
                <div className="dashboard-check is-done"><Check size={14} /><span>Private static AWS delivery</span><b>done</b></div>
                <div className="dashboard-check"><CircleDot size={14} /><span>IAM and network policy labs</span><b>next</b></div>
                <div className="dashboard-check"><CircleDot size={14} /><span>Detection and response practice</span><b>target</b></div>
              </div>
              <div className="dashboard-footer"><Terminal size={14} /><span>Every phase needs a project, not just a certificate.</span></div>
            </div>
          </div>
        </section>

        <section className="alt-section alt-about" id="about">
          <div className="alt-width alt-two-column">
            <div className="alt-section-label"><span>02</span><p>Operator profile</p></div>
            <div className="alt-about-content"><h2>Support is where I learned to think in <span>signals.</span></h2><p className="alt-large-copy">A ticket is rarely just a ticket. It is a small system showing where people, access, networks, and processes meet.</p><p>My day-to-day work involves diagnosing escalations, auditing quality, and turning repeated issues into clear guidance. That foundation is now becoming a cloud security mindset: understand the boundary, collect evidence, reduce risk, and document the decision.</p><div className="alt-contact-strip"><a href="tel:+8801410568455"><Phone size={15} /> +880 1410 568455</a><a href="mailto:hksameer990@gmail.com"><Mail size={15} /> hksameer990@gmail.com</a><a href="https://www.linkedin.com/in/khalid-ebne-walid-sameer/" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a></div></div>
          </div>
        </section>

        <section className="alt-section alt-skills" id="skills">
          <div className="alt-width">
            <div className="alt-section-intro"><div className="alt-section-label"><span>03</span><p>Security practice areas</p></div><div><h2>Four control surfaces I&apos;m<br /><span>learning to defend.</span></h2><p>Skills are shown as working areas, not inflated job titles. The AWS layer is active learning; the systems and networking layer is already backed by labs and support experience.</p></div></div>
            <div className="practice-grid">{practiceCards.map((card) => { const IconComponent = card.icon; return <article className="practice-card" key={card.title}><div className="practice-card-top"><span>{card.label}</span><IconComponent size={19} /></div><h3>{card.title}</h3><p>{card.description}</p><div className="practice-status"><span className="alt-live-dot" />{card.status}</div></article>; })}</div>
            <div className="toolbelt"><span className="toolbelt-label"><Wrench size={15} /> Current toolbelt</span><span>Linux</span><span>Windows Server</span><span>TCP/IP</span><span>Wireshark</span><span>PowerShell</span><span>Bash</span><span>AWS fundamentals</span></div>
          </div>
        </section>

        <section className="alt-section alt-experience" id="experience">
          <div className="alt-width alt-two-column">
            <div className="alt-section-label"><span>04</span><p>Experience record</p></div>
            <div className="experience-record">
              <article className="record-row record-current"><div className="record-marker"><span /></div><div className="record-main"><div className="record-meta"><span>03.2025 — present</span><span>ASL BPO · Uttara, Dhaka</span></div><h3>Quality Analyst</h3><p>Diagnose escalated VPN, AWS WorkSpaces, Intercom, Backoffice, and login issues while auditing chats, tickets, and email quality.</p><div className="record-proof"><span>155 escalations documented</span><span>Agent errors reduced to 5%</span></div></div></article>
              <article className="record-row"><div className="record-marker"><span /></div><div className="record-main"><div className="record-meta"><span>09.2023 — 02.2025</span><span>ASL BPO · Uttara, Dhaka</span></div><h3>Customer Care Representative</h3><p>Resolved 175+ daily inquiries across phone, email, and live chat, maintaining accurate CRM records and following technical issues through closure.</p><div className="record-proof"><span>20% lower customer wait time</span><span>FCR and CSAT performance</span></div></div></article>
            </div>
          </div>
        </section>

        <section className="alt-section alt-projects" id="projects">
          <div className="alt-width">
            <div className="alt-section-intro"><div className="alt-section-label"><span>05</span><p>Repository evidence</p></div><div><h2>Progress you can<br /><span>open and inspect.</span></h2><p>Each repository is a small piece of the path: systems, identity, network controls, host hardening, and evidence analysis.</p></div></div>
            <div className="repo-list">{repositories.map((repo, index) => { const IconComponent = repo.icon; return <article className="repo-row" key={repo.title}><div className="repo-number">0{index + 1}</div><div className="repo-icon"><IconComponent size={19} /></div><div className="repo-content"><div className="repo-meta"><span>{repo.category}</span><div>{repo.tags.map((tag) => <small key={tag}>{tag}</small>)}</div></div><h3>{repo.title}</h3><p>{repo.description}</p><strong><Check size={13} /> {repo.result}</strong></div><a className="repo-link" href={repo.href} target="_blank" rel="noreferrer" aria-label={`Open ${repo.title} repository`}><ExternalLink size={17} /></a></article>; })}</div>
            <div className="repo-footer"><span><Github size={15} /> More repositories on GitHub</span><a href="https://github.com/KEWSameer?tab=repositories" target="_blank" rel="noreferrer">View profile <ArrowUpRight size={14} /></a></div>
          </div>
        </section>

        <section className="alt-section alt-aws" id="aws-architecture">
          <div className="alt-width">
            <div className="alt-section-intro"><div className="alt-section-label"><span>06</span><p>AWS architecture</p></div><div><h2>Private origin.<br /><span>Public delivery.</span></h2><p>A free-tier-focused project that makes the security boundary visible: visitors reach CloudFront over HTTPS, while the S3 origin stays private.</p></div></div>
            <div className="aws-layout">
              <div className="aws-route"><div className="aws-route-header"><span>REQUEST TRACE</span><span className="aws-route-status"><span className="alt-live-dot" /> live</span></div><div className="aws-route-step"><div className="aws-route-icon"><Globe2 size={17} /></div><div><strong>Visitor</strong><span>Browser request</span></div><ChevronRight size={16} /></div><div className="aws-route-line" /><div className="aws-route-step"><div className="aws-route-icon aws-orange"><Cloud size={17} /></div><div><strong>CloudFront</strong><span>HTTPS delivery layer</span></div><ChevronRight size={16} /></div><div className="aws-route-line" /><div className="aws-route-step"><div className="aws-route-icon aws-teal"><ShieldCheck size={17} /></div><div><strong>Origin Access Control</strong><span>Signed origin access</span></div><ChevronRight size={16} /></div><div className="aws-route-line" /><div className="aws-route-step"><div className="aws-route-icon aws-teal"><Layers3 size={17} /></div><div><strong>Private S3 bucket</strong><span>Block Public Access on</span></div></div><div className="aws-route-footer"><Check size={14} /> Default CloudFront HTTPS address </div></div>
              <div className="aws-principles"><div className="aws-principle"><span>01</span><div><h3>Learn locally</h3><p>The portfolio is static and works without AWS credentials, a database, or a paid service while developing.</p></div></div><div className="aws-principle"><span>02</span><div><h3>Keep the origin private</h3><p>S3 is storage, not the public website. CloudFront is the controlled public entry point.</p></div></div><div className="aws-principle"><span>03</span><div><h3>Document every decision</h3><p>The deployment guide records the bucket, OAC, HTTPS, update, cost, and cleanup choices.</p></div></div><a className="aws-guide-link" href="#contact">Discuss the build <ArrowUpRight size={15} /></a></div>
            </div>
          </div>
        </section>

        <section className="alt-section alt-roadmap" id="roadmap">
          <div className="alt-width alt-two-column">
            <div className="alt-section-label"><span>07</span><p>Progress map</p></div>
            <div><h2>Practice now.<br /><span>Secure later.</span></h2><p className="alt-roadmap-intro">The target is cloud security engineering. The route is built from repeatable evidence, not a rushed list of certificates.</p><div className="stage-list">{progressStages.map((stage) => <div className={`stage-row stage-${stage.state}`} key={stage.number}><div className="stage-number">{stage.number}</div><div className="stage-track"><span /></div><div className="stage-copy"><div><h3>{stage.title}</h3><b>{stage.state}</b></div><p>{stage.detail}</p></div></div>)}</div></div>
          </div>
        </section>

        <section className="alt-section alt-contact" id="contact">
          <div className="alt-width contact-panel"><div><div className="alt-kicker"><span className="alt-kicker-number">08</span><span>Open channel</span></div><h2>Let&apos;s talk about<br /><span>reliable systems.</span></h2></div><div className="contact-details"><p>For IT support, cloud support, or an opportunity to grow into cloud security, reach me directly.</p><a href="mailto:hksameer990@gmail.com"><Mail size={16} /> hksameer990@gmail.com</a><a href="tel:+8801410568455"><Phone size={16} /> +880 1410 568455</a><a href="https://github.com/KEWSameer?tab=repositories" target="_blank" rel="noreferrer"><Github size={16} /> github.com/KEWSameer <ArrowUpRight size={14} /></a><a href="https://www.linkedin.com/in/khalid-ebne-walid-sameer/" target="_blank" rel="noreferrer"><Linkedin size={16} /> linkedin.com/in/khalid-ebne-walid-sameer <ArrowUpRight size={14} /></a></div></div>
        </section>
      </main>

      <footer className="alt-footer"><div className="alt-width alt-footer-inner"><span><span className="alt-brand-mark small"><ShieldCheck size={15} /></span> KEW / PRACTICE LOG</span><a href="#top">Back to top <ArrowUpRight size={13} /></a></div></footer>
    </div>
  );
}

export default AppAlternative;
