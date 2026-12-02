import { useEffect, useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  EyeOff,
  Zap,
  ClipboardCheck,
  ChartNoAxesCombined,
  Link as LinkIcon,
  History,
  ChevronRight,
  ChevronDown,
  LockKeyhole,
  Wifi,
  Fish,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";
import Logo from "../../components/navigation/Logo";
import { useAuth } from "../../contexts/AuthContext";

function scrollToSection(event, href) {
  if (!href.startsWith("#")) return;

  event.preventDefault();

  const target = document.querySelector(href);

  if (!target) return;

  // Menghitung posisi section dengan memperhitungkan navbar
  const navbarHeight = 64;

  const targetPosition =
    target.getBoundingClientRect().top + window.scrollY - navbarHeight;

  // Animasi scrolling
  window.scrollTo({
    top: targetPosition,
    behavior: "smooth",
  });

  // Memperbarui URL tanpa reload
  window.history.replaceState(null, "", href);
}

const landingNavigation = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#fitur" },
  { label: "How It Works", href: "#cara-kerja" },
  { label: "FAQ", href: "#faq" },
];

// ========================================
// DATA FEATURES
// ========================================

const features = [
  {
    icon: ClipboardCheck,
    title: "Digital Security Assessment",
    description:
      "18 brief evaluation indicators of daily habits across personal devices, passwords, emails, and networks.",
    action: "Self Assessment",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Results & Recommendations",
    description:
      "Precision personal risk matrix analysis (Low, Moderate, High) with actionable mitigation steps.",
    action: "Instant Diagnosis",
  },
  {
    icon: LinkIcon,
    title: "Phishing Link Checker",
    description:
      "Smart URL detection tool to inspect suspicious links or deceptive login portals before visiting.",
    action: "Verify Link",
  },
  {
    icon: History,
    title: "Progress & History Tracking",
    description:
      "Track your cybersecurity posture improvements over time and monitor your security posture.",
    action: "View Progress",
  },
];

// ========================================
// DATA HOW IT WORKS
// ========================================

const steps = [
  {
    number: "1",
    icon: ClipboardCheck,
    title: "Answer 18 questions",
    description:
      "Quick evaluation covering daily routines with devices, social media, and campus internet.",
    progress: "w-1/3",
  },
  {
    number: "2",
    icon: ChartNoAxesCombined,
    title: "View risk level",
    description:
      "Get an accurate summary score, your risk tier (Low, Moderate, High), and category breakdowns.",
    progress: "w-2/3",
  },
  {
    number: "3",
    icon: CheckCircle2,
    title: "Apply recommendations",
    description:
      "Follow prioritized, actionable guidance to patch digital vulnerabilities immediately.",
    progress: "w-full",
  },
];

// ========================================
// DATA FAQ
// ========================================

const faqItems = [
  {
    question: "What is CyberSense?",
    answer:
      "CyberSense is an evaluation platform for cybersecurity awareness and digital privacy protection built specifically for students and the academic community across universities.",
  },
  {
    question: "Is my personal data safe?",
    answer:
      "All data is encrypted in transit and at rest. Your assessment results are never shared or published to any third parties. We never collect personal credentials such as real account passwords.",
  },
  {
    question: "How long does the assessment take?",
    answer:
      "It takes only 5 to 7 minutes to complete all 18 questions based on realistic everyday campus scenarios.",
  },
  {
    question: "What do the risk levels mean?",
    answer:
      "Risk tiers are classified into three levels: Low (habits are relatively safe and resilient), Moderate (caution advised, gaps exist in certain areas), and High (immediate mitigation steps recommended to prevent account compromise).",
  },
  {
    question: "Is this service completely free?",
    answer:
      "Yes, it is 100% free for all students as part of educational research and a software engineering academic capstone initiative.",
  },
];

// ========================================
// COMPONENT: SECTION HEADER
// ========================================

function SectionHeading({ badge, title, description }) {
  return (
    <div className="mx-auto max-w-2xl space-y-3 text-center">
      <span className="inline-flex rounded-full bg-surface-container px-3 py-1 text-xs font-semibold text-primary-container">
        {badge}
      </span>

      <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        {title}
      </h2>

      <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
        {description}
      </p>
    </div>
  );
}

// ========================================
// COMPONENT: FAQ ACCORDION
// ========================================

function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="space-y-3" id="faq-accordion">
      {faqItems.map((item, index) => {
        const isOpen = activeIndex === index;

        return (
          <article
            key={item.question}
            className="overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm transition-all"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="text-sm font-semibold text-on-surface sm:text-base">
                {item.question}
              </span>

              <ChevronDown
                size={20}
                className={`shrink-0 text-secondary transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-on-surface-variant">
                {item.answer}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

// ========================================
// COMPONENT: HERO ILLUSTRATION
// ========================================

function HeroIllustration() {
  return (
    <div className="relative w-full max-w-md rounded-2xl bg-primary-container/40 p-6 shadow-2xl backdrop-blur-md">
      <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-primary-container/70 to-tertiary-container/80 p-8">
        {/* Decorative Grid */}
        <svg
          className="absolute inset-0 h-full w-full opacity-15"
          viewBox="0 0 200 200"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40H200M0 80H200M0 120H200M0 160H200"
            stroke="#ADC8F5"
            strokeDasharray="4 4"
            strokeWidth="0.75"
          />

          <path
            d="M40 0V200M80 0V200M120 0V200M160 0V200"
            stroke="#ADC8F5"
            strokeDasharray="4 4"
            strokeWidth="0.75"
          />
        </svg>

        {/* Shield */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-36 w-36 items-center justify-center">
            <div className="absolute inset-0 animate-pulse rounded-full bg-secondary-container/10 blur-xl" />

            <svg
              className="relative h-32 w-28 drop-shadow-lg"
              viewBox="0 0 120 140"
              fill="currentColor"
            >
              <path
                className="fill-primary-fixed"
                d="M60 4L14 26C14 74 34 116 60 136C86 116 106 74 106 26L60 4Z"
                opacity="0.9"
              />

              <path
                className="fill-secondary-fixed"
                d="M60 14L22 33C22 75 39 110 60 126C81 110 98 75 98 33L60 14Z"
                opacity="0.3"
              />

              <path
                d="M42 66L53 78L78 52"
                fill="none"
                stroke="#FFFFFF"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="8"
              />
            </svg>
          </div>

          <div className="mt-4 flex items-center gap-2.5 rounded-full bg-surface-container-lowest px-4 py-2 shadow-lg">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />

            <span className="text-xs font-bold uppercase tracking-wide text-primary">
              Digital Audit Ready
            </span>
          </div>
        </div>
      </div>

      {/* Mini Statistics */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/10 p-3.5 backdrop-blur-sm">
          <span className="block text-xs text-primary-fixed-dim">
            Evaluation Target
          </span>

          <span className="text-sm font-semibold text-on-primary">
            18 Indicators
          </span>
        </div>

        <div className="rounded-xl bg-white/10 p-3.5 backdrop-blur-sm">
          <span className="block text-xs text-primary-fixed-dim">
            Accuracy Level
          </span>

          <span className="text-sm font-semibold text-on-primary">
            Scientific Research
          </span>
        </div>
      </div>
    </div>
  );
}

// ========================================
// COMPONENT: HEADER
// ========================================

function LandingHeader({ user }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const navigation = landingNavigation;

  useEffect(() => {
    const sections = landingNavigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigation = (event, href, closeMenu = false) => {
    setActiveSection(href);
    if (closeMenu) setMobileMenuOpen(false);
    scrollToSection(event, href);
  };

  return (
    <header className="fixed top-0 z-50 w-full bg-surface-container-lowest/90 shadow-[0_1px_8px_rgba(20,36,61,0.06)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(event) => handleNavigation(event, item.href)}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                activeSection === item.href
                  ? "font-semibold text-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 sm:flex">
          {!user && (
            <Link
              to="/login"
              className="rounded-lg bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-surface-container"
            >
              Log In
            </Link>
          )}

          <Link
            to={user ? "/dashboard" : "/signup"}
            className="rounded-lg bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
          >
            {user ? "Dashboard" : "Get Started"}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          className="rounded-lg p-2 text-primary hover:bg-surface-container md:hidden"
        >
          {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-outline-variant/30 bg-white px-6 py-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-4">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => handleNavigation(event, item.href, true)}
                className={`text-sm font-medium hover:text-primary ${
                  activeSection === item.href
                    ? "font-semibold text-primary"
                    : "text-on-surface-variant"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            {!user && (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-outline-variant px-4 py-2.5 text-center text-sm font-semibold text-primary"
              >
                Log In
              </Link>
            )}

            <Link
              to={user ? "/dashboard" : "/signup"}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg bg-primary-container px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              {user ? "Dashboard" : "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// ========================================
// COMPONENT: FOOTER
// ========================================

function LandingFooter() {
  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#fitur" },
    { label: "How It Works", href: "#cara-kerja" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <footer className="bg-tertiary pt-12 pb-10 text-on-tertiary">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex">
              <Logo />
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-on-tertiary-container">
              Personal cybersecurity and privacy risk assessment platform for
              individuals and organizations.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-tertiary">
              Navigation
            </h4>

            <ul className="space-y-2">
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(event) => scrollToSection(event, item.href)}
                    className="text-sm text-on-tertiary-container transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Privacy */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-tertiary">
              Privacy & Policies
            </h4>

            <ul className="space-y-2 text-sm text-on-tertiary-container">
              <li>Student Data Protection</li>
              <li>Risk Methodology</li>
              <li>Academic Integrity</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-tertiary">
              Contact & Support
            </h4>

            <p className="text-sm text-on-tertiary-container">
              Software Engineering & Cybersecurity Lab
            </p>

            <a
              href="mailto:support@cybersense.ac.id"
              className="text-sm text-on-tertiary-container transition-colors hover:text-white"
            >
              support@cybersense.ac.id
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-4 flex flex-col items-center justify-between gap-4 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-on-tertiary-container">
            © 2025 CyberSense Platform. All rights reserved.
          </p>

          <span className="rounded-full bg-tertiary-container px-3 py-1 text-xs text-on-tertiary-container">
            Software Engineering Capstone Project
          </span>
        </div>
      </div>
    </footer>
  );
}

// ========================================
// MAIN LANDING PAGE
// ========================================

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface">
      <LandingHeader user={user} />

      <main className="w-full pt-16">
        {/* ==================================
            HERO SECTION
        ================================== */}

        <section
          id="home"
          className="relative w-full overflow-hidden bg-primary text-on-primary"
        >
          {/* Background Pattern */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#adc8f5_1px,transparent_1px)] opacity-10 [background-size:24px_24px]" />

          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-container opacity-40 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
              {/* Hero Content */}
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-secondary-fixed" />

                  <span className="text-xs font-semibold uppercase tracking-wide text-surface-container">
                    Digital Risk Assessment 2026
                  </span>
                </div>

                <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[40px] lg:leading-[1.2]">
                  Know How Safe Your Digital Habits Really Are
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-primary-fixed-dim sm:text-lg">
                  Measure your digital security and privacy risk through
                  comprehensive, scenario-based evaluations.
                </p>

                <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:items-center">
                  <Link
                    to={user ? "/assessment" : "/signup"}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-surface-container-lowest px-6 py-3.5 text-sm font-bold text-primary shadow-md transition-all hover:bg-surface-container"
                  >
                    <span>Start Assessment</span>

                    <ArrowRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

               <a
  href="#fitur"
  className="inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:bg-white/10"
>
  Explore Features
</a>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 text-xs font-medium text-on-primary-container sm:text-sm">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-surface-container" />
                    <span>Standardized</span>
                  </div>

                  <span className="hidden text-surface-tint opacity-40 sm:inline">
                    •
                  </span>

                  <div className="flex items-center gap-2">
                    <EyeOff size={18} className="text-surface-container" />
                    <span>100% Anonymous & Private</span>
                  </div>

                  <span className="hidden text-surface-tint opacity-40 sm:inline">
                    •
                  </span>

                  <div className="flex items-center gap-2">
                    <Zap size={18} className="text-surface-container" />
                    <span>Instant Results</span>
                  </div>
                </div>
              </div>

              {/* Hero Illustration */}
              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <HeroIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* ==================================
            STATISTICS SECTION
        ================================== */}

        <section className="w-full bg-surface-container-lowest py-8 shadow-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 text-center lg:px-12 md:grid-cols-4">
            {[
              ["18", "Cyber Security Scenarios"],
              ["5-7m", "Estimated Assessment Time"],
              ["3 Tiers", "Specific Risk Mapping"],
              ["100%", "Free & No Tracking"],
            ].map(([number, label]) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center p-2"
              >
                <span className="text-3xl font-bold tracking-tight text-primary">
                  {number}
                </span>

                <span className="mt-1 text-xs text-on-surface-variant sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ==================================
            FEATURES SECTION
        ================================== */}

        <section id="fitur" className="w-full bg-surface py-20 lg:py-24">
          <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-12">
            <SectionHeading
              badge="Functional Modules"
              title="Comprehensive Account Protection Features"
              description="Tailored for everyday digital routines, public Wi-Fi hotspots, cloud accounts, and email security."
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    className="group flex flex-col justify-between rounded-2xl bg-surface-container-lowest p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="space-y-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-low text-primary transition-colors group-hover:bg-primary-container group-hover:text-on-primary">
                        <Icon size={24} />
                      </div>

                      <h3 className="text-base font-semibold text-on-surface">
                        {feature.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-on-surface-variant">
                        {feature.description}
                      </p>
                    </div>

                    <div className="pt-6">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                        {feature.action}
                        <ChevronRight size={15} />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================================
            HOW IT WORKS SECTION
        ================================== */}

        <section
          id="cara-kerja"
          className="w-full bg-surface-container-low py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-12">
            <SectionHeading
              badge="Practical Steps"
              title="How CyberSense Works"
              description="Get clear insights in three simple steps without complex technical setup."
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.number}
                    className="relative flex flex-col space-y-4 rounded-2xl bg-surface-container-lowest p-8 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-base font-bold text-on-primary">
                        {step.number}
                      </span>

                      <Icon size={25} className="text-secondary" />
                    </div>

                    <h3 className="text-base font-bold text-on-surface">
                      {step.title}
                    </h3>

                    <p className="flex-1 text-sm leading-relaxed text-on-surface-variant">
                      {step.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
                        <div
                          className={`h-full rounded-full bg-primary ${step.progress}`}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================================
            ASSESSMENT PREVIEW
        ================================== */}

        <section className="w-full   bg-surface py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-surface-container-lowest p-8 shadow-sm lg:grid-cols-12 lg:gap-8 lg:p-12">
              {/* Left Content */}
              <div className="space-y-4 lg:col-span-6">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  Assessment Report Preview
                </span>

                <h2 className="text-2xl font-bold text-primary sm:text-3xl">
                  Clear, Action-Oriented Risk Reports
                </h2>

                <p className="text-sm leading-relaxed text-on-surface-variant">
                  Evaluation results synthesized without confusing technical
                  jargon. Easily understand vulnerable areas (like password
                  hygiene or public Wi-Fi) with step-by-step mitigation
                  instructions.
                </p>

                {/* Risk Levels */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Low (Safe)
                  </span>

                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                    Moderate (Caution)
                  </span>

                  <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                    High (Critical)
                  </span>
                </div>
              </div>

              {/* Right Preview Card */}
              <div className="space-y-4 rounded-2xl bg-surface-container-low p-5 sm:p-6 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/30 pb-4">
                  <span className="text-sm font-bold text-primary">
                    Digital Cyber Profile Simulation
                  </span>

                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
                    Risk: Moderate
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-container-lowest p-3 shadow-sm">
                    <div className="flex items-center gap-3">
                      <LockKeyhole
                        size={20}
                        className="shrink-0 text-primary"
                      />

                      <span className="text-xs font-medium text-on-surface sm:text-sm">
                        Account & Password Strength
                      </span>
                    </div>

                    <span className="shrink-0 text-xs font-bold text-emerald-600">
                      Optimal
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-container-lowest p-3 shadow-sm">
                    <div className="flex items-center gap-3">
                      <Wifi size={20} className="shrink-0 text-secondary" />

                      <span className="text-xs font-medium text-on-surface sm:text-sm">
                        Public Wi-Fi Connection Habits
                      </span>
                    </div>

                    <span className="shrink-0 text-xs font-bold text-amber-600">
                      Needs Review
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-container-lowest p-3 shadow-sm">
                    <div className="flex items-center gap-3">
                      <Fish size={20} className="shrink-0 text-error" />

                      <span className="text-xs font-medium text-on-surface sm:text-sm">
                        Social Media Phishing Resilience
                      </span>
                    </div>

                    <span className="shrink-0 text-xs font-bold text-error">
                      Vulnerable
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================
            FAQ SECTION
        ================================== */}

        <section
          id="faq"
          className="w-full bg-surface-container-low py-20 lg:py-24"
        >
          <div className="mx-auto max-w-4xl space-y-12 px-6 lg:px-12">
            <SectionHeading
              badge="Information Center"
              title="Frequently Asked Questions"
              description="Learn more about our methodology, data privacy, and the purpose behind CyberSense."
            />

            <FAQAccordion />
          </div>
        </section>

        {/* ==================================
            BOTTOM CTA
        ================================== */}

        <section className="relative w-full  v= overflow-hidden bg-primary py-20 text-on-primary">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#adc8f5_1px,transparent_1px)] opacity-10 [background-size:20px_20px]" />

          <div className="relative z-10 mx-auto max-w-5xl space-y-6 px-6 text-center lg:px-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Protect Your Digital Privacy Starting Today
            </h2>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-primary-fixed-dim">
              Measure your digital security and privacy risk through
              comprehensive, scenario-based evaluations.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
              <Link
                to={user ? "/assessment" : "/signup"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-surface-container-lowest px-8 py-4 text-sm font-bold text-primary shadow-lg transition-all hover:bg-surface-container sm:w-auto"
              >
                <span>Start Free Assessment</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ==================================
          FOOTER
      ================================== */}

      <LandingFooter />
    </div>
  );
}
