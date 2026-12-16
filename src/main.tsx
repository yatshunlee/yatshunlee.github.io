import React, { useState, useEffect } from 'react';
import LiarsDiceCalc from './components/LiarsDiceCalc';
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Sun,
  Moon,
  ArrowUpRight,
  MapPin,
  Briefcase,
  FolderKanban,
  BookOpen,
  GraduationCap,
  Check,
  Copy,
  X,
  ExternalLink,
  Code2,
  Sparkles,
  Calendar,
  Clock,
  ChevronRight,
  Terminal,
} from 'lucide-react';

/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * Easily customize your personal info, projects, experience, and writing here.
 * ============================================================================
 */
const PORTFOLIO_DATA = {
  profile: {
    name: 'Jasper Lee',
    handle: '@yatshunlee',
    role: 'Data Engineer | Data Scientist',
    location: 'Hong Kong',
    availability: 'Healthy',
    email: 'yatshunlee@gmail.com',
    avatarEmoji: '👨‍💻',
    bio: [
      'My work sits at the intersection of engineering, mathematics, and design systems.',
      'Realizing how LLM outperforming my brain, and still, interested in how math solves real world problems.',
      // 'Try to follow the Ocam’s razor principle in my work, and I believe that simplicity is the ultimate sophistication.',
    ],
    socials: [
      { name: 'GitHub', url: 'https://github.com/yatshunlee', icon: 'github' },
      { name: 'LinkedIn', url: 'https://hk.linkedin.com/in/yatshunlee', icon: 'linkedin' },
      // { name: 'X / Twitter', url: 'https://x.com', icon: 'twitter' },
    ],
  },

  projects: [
    {
      id: 'proj-5',
      title: 'Liar Dice Calculator',
      tagline: 'Try not to touch my beer until it is hot.',
      category: 'Data Analytics',
      year: '2024',
      featured: false,
      tags: ['Statistics'],
      widget: 'liars-dice',
      demoUrl: '',
      repoUrl: 'https://github.com/yatshunlee/liar-dice-calculator/tree/main',
      highlights: [
        'Tried once not touching my beer at all until my friend drank his 2nd one, reducing >50% of the cost',
      ],
    },
    {
      id: 'proj-4',
      title: 'Lending Club Loan Analysis',
      tagline: 'Interactive BI dashboard.',
      category: 'Data Analytics',
      year: '2024',
      featured: false,
      tags: ['PowerBI', 'Data Analytics', 'SQL'],
      demoUrl: 'https://www.youtube.com/watch?v=2k56Tr0qhLI',
      repoUrl: 'https://github.com/yatshunlee/lending-club-credit-risk-analysis',
      highlights: [
        'To find loans with high credit risk.',
      ],
    },
    {
      id: 'proj-3',
      title: 'Conditional Autoregressive Value at Risk (CAVaR)',
      tagline: 'Models portofolio tail risk using a conditional autoregressive framework for financial time series.',
      category: 'Quantitative Finance',
      year: '2023',
      featured: true,
      tags: ['Optimization', 'Statistics', 'Time Series', 'Python'],
      demoUrl: 'https://www.youtube.com/watch?v=1NhIeDSbeXE',
      repoUrl: 'https://github.com/yatshunlee/CAViaR',
      highlights: [
        'Implemented CAViaR model to estimate Value at Risk (VaR) for financial portfolios.',
      ],
    },
    {
      id: 'proj-2',
      title: 'Market Return Prediction',
      tagline: 'Predicts market returns using advanced statistical models, outperforming SP500.',
      category: 'Quantitative Finance',
      year: '2022',
      featured: true,
      tags: ['Machine Learning', 'Time Series', 'Python'],
      demoUrl: '',
      repoUrl: '',
      highlights: [
        'Developed a machine learning model to predict market returns with an OOS positive R-squared value.',
      ],
    },
    {
      id: 'proj-1',
      title: 'RL Agent for QWOP',
      tagline: 'Reinforcement learning agent trained to play the notoriously difficult QWOP game using q learning.',
      category: 'Reinforcement Learning',
      year: '2022',
      featured: false,
      tags: ['PyTorch', 'OpenAI Gym', 'Reinforcement Learning'],
      demoUrl: '',
      repoUrl: 'https://github.com/yatshunlee/qwop_RL',
      highlights: [
        'Completed the entire 100 metres race - better than 99% of human players.',
      ],
    },
  ],

  experience: [
    {
      id: 'exp-4',
      role: 'Data Engineer',
      company: 'Millennium Management',
      period: '2025 — Present',
      location: 'Hong Kong',
      summary:
        'Working in a global data team to power data-driven decision making.',
    },
    {
      id: 'exp-3',
      role: 'Data Analyst',
      company: 'Blue Cross Insurance, an AIA company',
      period: '2024 — 2025',
      location: 'Hong Kong',
      summary:
        'Shipped executive BI dashboards and automated ticketing workflows across core business units.',
    },
    {
      id: 'exp-2',
      role: 'Data Scientist',
      company: 'Aviation Services Research Center, PolyU',
      period: '2021 — 2023',
      location: 'Hong Kong',
      summary:
        'Deployed computer vision and deep learning systems to automate aircraft inspection.',
    },
    {
      id: 'exp-1',
      role: 'Audiovisual Engineer',
      company: 'SM&W Consulting',
      period: '2019 — 2021',
      location: 'Hong Kong',
      summary:
        'Engineered commercial AV systems before pivoting into software and data.',
    },
  ],

  education: [
    {
      id: 'edu-2',
      degree: 'MSc in Data Science',
      school: 'CityU',
      period: '2021 — 2023',
      location: 'Hong Kong',
    },
    {
      id: 'edu-1',
      degree: 'BEng in Mechanical Engineering',
      school: 'PolyU',
      period: '2015 — 2019',
      location: 'Hong Kong',
    },
  ],

  notes: [
    {
      id: 'note-1',
      title: 'Why do I prefer minimalism?',
      date: 'Dec 17, 2026',
      readTime: '1 min read',
      summary: 'Makes everything as simple as possible, but not simpler.',
      content: [
        'We have too limited attention spans and time. :D',
      ],
    },
  ],
};

/**
 * Helper to render social icons cleanly
 */
const SocialIcon = ({ type, className = 'w-4 h-4' }) => {
  switch (type) {
    case 'github':
      return <Github className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'twitter':
      return <Twitter className={className} />;
    default:
      return <ArrowUpRight className={className} />;
  }
};

export default function App() {
  // Theme state: defaults to light (warm Notion off-white) with smooth dark mode toggle
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeNote, setActiveNote] = useState(null);

  // Sync system preference on initial mount if user prefers dark
  useEffect(() => {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setDarkMode(true);
      }
    } catch {
      // Fallback safely to light mode
    }
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setActiveNote(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categories = ['All', ...Array.from(new Set(PORTFOLIO_DATA.projects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  // Notion / Super.so inspired color palette tokens
  const theme = darkMode
    ? {
        bg: 'bg-[#191919]',
        text: 'text-[#EBEBEB]',
        muted: 'text-[#9B9A97]',
        subtle: 'text-[#787774]',
        border: 'border-[#2F2F2F]',
        cardBg: 'bg-[#202020]',
        cardHover: 'hover:bg-[#262626]',
        calloutBg: 'bg-[#222222]',
        pillBg: 'bg-[#2A2A2A]',
        pillActive: 'bg-[#EBEBEB] text-[#191919]',
        divider: 'border-[#2B2B2B]',
        modalOverlay: 'bg-black/70',
      }
    : {
        bg: 'bg-[#FFFFFF]',
        text: 'text-[#37352F]',
        muted: 'text-[#6B6A65]',
        subtle: 'text-[#9B9A97]',
        border: 'border-[#E9E9E7]',
        cardBg: 'bg-[#FBFBFA]',
        cardHover: 'hover:bg-[#F5F5F3]',
        calloutBg: 'bg-[#F7F6F3]',
        pillBg: 'bg-[#F1F1EF]',
        pillActive: 'bg-[#37352F] text-[#FFFFFF]',
        divider: 'border-[#EDEDEB]',
        modalOverlay: 'bg-black/35',
      };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 selection:bg-amber-200/60 selection:text-stone-900 ${theme.bg} ${theme.text} font-sans antialiased`}
    >
      {/* Top Minimal Sticky Navigation Bar (Super.so style) */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-md transition-colors duration-200 border-b ${theme.border} ${
          darkMode ? 'bg-[#191919]/85' : 'bg-[#FFFFFF]/85'
        }`}
      >
        <div className="max-w-[740px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          {/* Breadcrumb / Page Title */}
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-medium tracking-tight hover:opacity-80 transition-opacity"
          >
            <span className="text-base" role="img" aria-label="avatar">
              {PORTFOLIO_DATA.profile.avatarEmoji}
            </span>
            <span>{PORTFOLIO_DATA.profile.name}</span>
            <span className={`hidden sm:inline text-xs font-normal ${theme.subtle}`}>
              / portfolio
            </span>
          </a>

          {/* Quick Jump Links & Theme Toggle */}
          <div className="flex items-center gap-1 sm:gap-2">
            <nav className="hidden sm:flex items-center gap-1 text-xs font-medium">
              <a
                href="#work"
                className={`px-2.5 py-1.5 rounded-md transition-colors ${theme.muted} ${theme.cardHover}`}
              >
                Work
              </a>
              <a
                href="#experience"
                className={`px-2.5 py-1.5 rounded-md transition-colors ${theme.muted} ${theme.cardHover}`}
              >
                Experience
              </a>
              <a
                href="#education"
                className={`px-2.5 py-1.5 rounded-md transition-colors ${theme.muted} ${theme.cardHover}`}
              >
                Education
              </a>
              <a
                href="#notes"
                className={`px-2.5 py-1.5 rounded-md transition-colors ${theme.muted} ${theme.cardHover}`}
              >
                Notes
              </a>
            </nav>

            <div className={`hidden sm:block h-4 w-[1px] mx-1 ${theme.border} border-r`} />

            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle color theme"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2 rounded-md border transition-colors ${theme.border} ${theme.cardHover} ${theme.muted}`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Column Document Container */}
      <main id="top" className="max-w-[740px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-24">
        {/* ================================================================
            1. HERO / NOTION PAGE HEADER
           ================================================================ */}
        <section className="space-y-6">
          {/* Notion-style Large Page Icon */}
          <div className="flex items-center justify-between">
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl border shadow-xs ${theme.calloutBg} ${theme.border}`}
            >
              {PORTFOLIO_DATA.profile.avatarEmoji}
            </div>

            {/* Subtle Status Badge */}
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${theme.calloutBg} ${theme.border} ${theme.muted}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {PORTFOLIO_DATA.profile.availability}
            </div>
          </div>

          {/* Name & Title */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {PORTFOLIO_DATA.profile.name}
            </h1>
            <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm ${theme.muted}`}>
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                {PORTFOLIO_DATA.profile.role}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {PORTFOLIO_DATA.profile.location}
              </span>
            </div>
          </div>

          {/* Notion Callout Block Bio */}
          <div
            className={`p-4 sm:p-5 rounded-xl border text-[15px] leading-relaxed space-y-3 ${theme.calloutBg} ${theme.border}`}
          >
            {PORTFOLIO_DATA.profile.bio.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? theme.text : theme.muted}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Social Links & Quick Email Copy */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {PORTFOLIO_DATA.profile.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${theme.border} ${theme.cardBg} ${theme.cardHover}`}
              >
                <SocialIcon type={social.icon} className="w-3.5 h-3.5" />
                <span>{social.name}</span>
                <ArrowUpRight className={`w-3 h-3 ${theme.subtle}`} />
              </a>
            ))}

            <button
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${theme.border} ${theme.cardBg} ${theme.cardHover}`}
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied email</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.profile.email}</span>
                  <Copy className={`w-3 h-3 ${theme.subtle}`} />
                </>
              )}
            </button>
          </div>
        </section>

        <hr className={`my-12 border-t ${theme.divider}`} />

        {/* ================================================================
            2. SELECTED PROJECTS / WORKS (Notion Database Gallery Feel)
           ================================================================ */}
        <section id="work" className="scroll-mt-20 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FolderKanban className={`w-4 h-4 ${theme.muted}`} />
              <h2 className="text-lg font-semibold tracking-tight">Selected Work</h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isActive ? theme.pillActive : `${theme.pillBg} ${theme.muted} ${theme.cardHover}`
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-xl border transition-all duration-150 cursor-pointer ${theme.cardBg} ${theme.border} ${theme.cardHover}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${theme.pillBg} ${theme.muted}`}
                    >
                      {project.category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="Source Code"
                          aria-label="Source Code"
                          className={`p-1 rounded-md transition-colors ${theme.subtle} hover:text-current`}
                        >
                          <Code2 className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span
                          title="Source code unavailable at the moment"
                          className={`inline-flex items-center gap-1 text-[10px] ${theme.subtle}`}
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          Unavailable
                        </span>
                      )}
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="Live Demo"
                          aria-label="Live Demo"
                          className={`p-1 rounded-md transition-colors ${theme.subtle} hover:text-current`}
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span
                          title="Live demo unavailable at the moment"
                          className={`inline-flex items-center gap-1 text-[10px] ${theme.subtle}`}
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          Unavailable
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[15px] group-hover:underline underline-offset-4">
                      {project.title}
                    </h3>
                    <p className={`mt-1 text-xs sm:text-[13px] leading-relaxed ${theme.muted}`}>
                      {project.tagline}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap items-center gap-1.5 mt-4 pt-3 border-t border-dashed border-current/10">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[11px] px-2 py-0.5 rounded ${theme.pillBg} ${theme.subtle}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <hr className={`my-12 border-t ${theme.divider}`} />

        {/* ================================================================
            3. EXPERIENCE / TIMELINE
           ================================================================ */}
        <section id="experience" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-2">
            <Briefcase className={`w-4 h-4 ${theme.muted}`} />
            <h2 className="text-lg font-semibold tracking-tight">Experience</h2>
          </div>

          <div className="space-y-6">
            {PORTFOLIO_DATA.experience.map((item) => (
              <div
                key={item.id}
                className="group relative pl-5 border-l-2 transition-colors border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-[15px]">
                    {item.role}{' '}
                    <span className={`font-normal ${theme.muted}`}>· {item.company}</span>
                  </h3>
                  <span className={`text-xs font-mono ${theme.subtle}`}>{item.period}</span>
                </div>
                <p className={`mt-1.5 text-sm leading-relaxed ${theme.muted}`}>{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className={`my-12 border-t ${theme.divider}`} />

        {/* ================================================================
            4. EDUCATION
           ================================================================ */}
        <section id="education" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-2">
            <GraduationCap className={`w-4 h-4 ${theme.muted}`} />
            <h2 className="text-lg font-semibold tracking-tight">Education</h2>
          </div>

          <div className="space-y-6">
            {PORTFOLIO_DATA.education.map((item) => (
              <div
                key={item.id}
                className="group relative pl-5 border-l-2 transition-colors border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-[15px]">
                    {item.degree}{' '}
                    <span className={`font-normal ${theme.muted}`}>· {item.school}</span>
                  </h3>
                  <span className={`text-xs font-mono ${theme.subtle}`}>{item.period}</span>
                </div>
                <p className={`mt-1.5 flex items-center gap-1.5 text-sm ${theme.muted}`}>
                  <MapPin className="w-3.5 h-3.5" />
                  {item.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className={`my-12 border-t ${theme.divider}`} />

        {/* ================================================================
            5. WRITING / NOTES (Notion Page List Style)
           ================================================================ */}
        <section id="notes" className="scroll-mt-20 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className={`w-4 h-4 ${theme.muted}`} />
              <h2 className="text-lg font-semibold tracking-tight">Writing & Notes</h2>
            </div>
            <span className={`text-xs ${theme.subtle}`}>Click a note to read</span>
          </div>

          <div className={`divide-y rounded-xl border overflow-hidden ${theme.border} ${theme.divider}`}>
            {PORTFOLIO_DATA.notes.map((note) => (
              <button
                key={note.id}
                onClick={() => setActiveNote(note)}
                className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${theme.cardBg} ${theme.cardHover}`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm truncate">{note.title}</span>
                  </div>
                  <p className={`text-xs truncate ${theme.muted}`}>{note.summary}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`hidden sm:inline text-xs font-mono ${theme.subtle}`}>
                    {note.date}
                  </span>
                  <ChevronRight className={`w-4 h-4 ${theme.subtle}`} />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ================================================================
            6. FOOTER
           ================================================================ */}
        <footer
          className={`mt-16 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${theme.divider} ${theme.subtle}`}
        >
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name}. Built with clarity & care.
          </p>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:underline underline-offset-4">
              Back to top ↑
            </a>
          </div>
        </footer>
      </main>

      {/* ==================================================================
          PROJECT DETAIL MODAL (Notion Page Peek Drawer/Modal)
         ================================================================== */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs transition-opacity ${theme.modalOverlay}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border p-6 sm:p-7 shadow-2xl space-y-5 ${theme.bg} ${theme.border}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span
                  className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded ${theme.pillBg} ${theme.muted}`}
                >
                  {activeProject.category} · {activeProject.year}
                </span>
                <h3 className="text-xl font-bold tracking-tight pt-1">{activeProject.title}</h3>
              </div>

              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className={`p-1.5 rounded-lg border transition-colors ${theme.border} ${theme.cardHover} ${theme.muted}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className={`text-sm leading-relaxed ${theme.muted}`}>{activeProject.tagline}</p>

            {/* Key Highlights */}
            <div className={`p-4 rounded-xl border space-y-2 ${theme.calloutBg} ${theme.border}`}>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-75">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Highlights</span>
              </div>
              <ul className={`space-y-2 text-xs sm:text-sm list-disc pl-4 ${theme.muted}`}>
                {activeProject.highlights.map((point, i) => (
                  <li key={i} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-xs px-2.5 py-1 rounded-md font-medium ${theme.pillBg} ${theme.muted}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {activeProject.widget === 'liars-dice' && <LiarsDiceCalc theme={theme} />}

            {/* Action Buttons */}
            <div className={`pt-4 border-t flex items-center gap-3 ${theme.divider}`}>
              {activeProject.demoUrl ? (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 ${theme.pillActive}`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Preview</span>
                </a>
              ) : (
                <span
                  aria-label="Live preview unavailable at the moment"
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold opacity-60 ${theme.pillActive}`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Preview unavailable at the moment</span>
                </span>
              )}
              {activeProject.repoUrl ? (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors ${theme.border} ${theme.cardBg} ${theme.cardHover}`}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
              ) : (
                <span
                  aria-label="Source code unavailable at the moment"
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border opacity-60 ${theme.border} ${theme.cardBg}`}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source unavailable at the moment</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================
          NOTE / ARTICLE READER MODAL
         ================================================================== */}
      {activeNote && (
        <div
          onClick={() => setActiveNote(null)}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs transition-opacity ${theme.modalOverlay}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl space-y-5 ${theme.bg} ${theme.border}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className={`flex items-center gap-3 text-xs ${theme.subtle}`}>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeNote.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {activeNote.readTime}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{activeNote.title}</h3>
              </div>

              <button
                onClick={() => setActiveNote(null)}
                aria-label="Close article"
                className={`p-1.5 rounded-lg border transition-colors shrink-0 ${theme.border} ${theme.cardHover} ${theme.muted}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <hr className={`border-t ${theme.divider}`} />

            <div className={`space-y-4 text-sm sm:text-[15px] leading-relaxed ${theme.muted}`}>
              {activeNote.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {activeNote.widget === 'liars-dice' && <LiarsDiceCalc theme={theme} />}
          </div>
        </div>
      )}
    </div>
  );
}