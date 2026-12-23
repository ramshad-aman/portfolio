import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Terminal,
  Moon,
  Sun,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Clock,
  FileText,
  Code2,
  Sparkles,
  Send,
  Globe,
  Award,
  Briefcase,
  GraduationCap,
  Layers,
  MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Analytics } from "@vercel/analytics/react";
import emailjs from "@emailjs/browser";

import {
  PROFILE,
  HERO_ROLES,
  HERO_STATS,
  ABOUT_LINES,
  SKILL_CATEGORIES,
  PROJECTS,
  CAREER_TIMELINE,
  EDUCATION_TIMELINE,
  ACHIEVEMENTS,
} from "../data/portfolioData";
import { COLOR_THEMES, type WindowStyle } from "../config/theme";
import {
  ScrollProgress,
  MouseSpotlight,
  CyberGridBackground,
  FloatingCodeParticles,
  TechMarquee,
  SectionDivider,
  BackToTop,
  StatusToast,
  SpotlightCard,
} from "./Effects";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "career", label: "Career" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SKILL_FILTERS = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "databases", label: "Databases" },
  { id: "devops", label: "Cloud & Tools" },
] as const;

const PROJECT_FILTERS = [
  "All",
  "Laravel",
  "MySQL",
  "React.js",
  "Node.js",
  "REST APIs",
  "Webhooks",
  "RBAC",
];

export default function EnhancedPortfolio() {
  const [activeWindow, setActiveWindow] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [terminalStyle, setTerminalStyle] = useState<WindowStyle>("modern");
  const [skillFilter, setSkillFilter] =
    useState<(typeof SKILL_FILTERS)[number]["id"]>("all");
  const [projectFilter, setProjectFilter] = useState("All");
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const theme = COLOR_THEMES.green;

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4500);
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current || isSending) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as
      | string
      | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as
      | string
      | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as
      | string
      | undefined;

    if (!serviceId || !templateId || !publicKey) {
      showToast(
        "error",
        `Email service not configured. Please email ${PROFILE.email} directly.`
      );
      return;
    }

    setIsSending(true);
    emailjs
      .sendForm(serviceId, templateId, formRef.current, { publicKey })
      .then(() => {
        showToast("success", "Message sent successfully! I'll reply soon.");
        formRef.current?.reset();
      })
      .catch((error: { text?: string; message?: string; status?: number }) => {
        const detail = error?.text || error?.message;
        console.error("EmailJS Error:", error);
        showToast(
          "error",
          detail
            ? `Failed to send (${detail}). Please email ${PROFILE.email} directly.`
            : `Failed to send message. Please email ${PROFILE.email} directly.`
        );
      })
      .finally(() => setIsSending(false));
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "projects",
        "career",
        "education",
        "contact",
      ];
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (currentSection) {
        setActiveWindow(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setTerminalStyle((prev) => {
      if (!isDarkMode) return "paper";
      return prev === "paper" ? "modern" : prev;
    });
  }, [isDarkMode]);

  const getButtonColor = (
    style: WindowStyle,
    type: "close" | "minimize" | "maximize"
  ) => {
    const colors: Record<
      Exclude<WindowStyle, "minimal">,
      { close: string; minimize: string; maximize: string }
    > = {
      modern: {
        close: "bg-red-500",
        minimize: "bg-yellow-500",
        maximize: "bg-green-500",
      },
      retro: {
        close: "bg-green-500/60",
        minimize: "bg-green-500/60",
        maximize: "bg-green-500/60",
      },
      glass: {
        close: "bg-white/30",
        minimize: "bg-white/30",
        maximize: "bg-white/30",
      },
      neon: {
        close: "bg-purple-500",
        minimize: "bg-purple-400",
        maximize: "bg-purple-300",
      },
      matrix: {
        close: "bg-green-500",
        minimize: "bg-green-400",
        maximize: "bg-green-300",
      },
      cyberpunk: {
        close: "bg-yellow-500",
        minimize: "bg-yellow-400",
        maximize: "bg-yellow-300",
      },
      gradient: {
        close: "bg-gradient-to-r from-purple-500 to-pink-500",
        minimize: "bg-gradient-to-r from-pink-500 to-red-500",
        maximize: "bg-gradient-to-r from-red-500 to-orange-500",
      },
      vaporwave: {
        close: "bg-pink-500",
        minimize: "bg-purple-500",
        maximize: "bg-blue-500",
      },
      paper: {
        close: "bg-red-400",
        minimize: "bg-amber-400",
        maximize: "bg-emerald-400",
      },
    };
    if (style === "minimal") return "";
    return colors[style][type];
  };

  interface WindowProps {
    title: string;
    children: React.ReactNode;
    isActive?: boolean;
    style?: WindowStyle;
  }

  const Window = ({
    title,
    children,
    isActive = false,
    style = terminalStyle,
  }: WindowProps) => {
    const styles: Record<
      WindowStyle,
      {
        window: string;
        header: string;
        buttons: string;
        button: string;
        title: string;
        content: string;
      }
    > = {
      modern: {
        window: isDarkMode
          ? `bg-zinc-950/80 backdrop-blur-md rounded-xl border ${theme.borderClass} shadow-xl`
          : `bg-white/90 backdrop-blur-md rounded-xl border border-zinc-200 shadow-lg`,
        header: isDarkMode
          ? `px-4 py-2.5 border-b ${theme.borderClass} bg-zinc-900/60`
          : `px-4 py-2.5 border-b border-zinc-200 bg-zinc-100/70`,
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded-full",
        title: `text-xs md:text-sm ${
          isDarkMode ? theme.textClass : "text-zinc-700"
        } font-mono`,
        content: "p-3.5 sm:p-5 lg:p-6",
      },
      retro: {
        window:
          "bg-zinc-900 rounded border-2 border-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.2)]",
        header: "px-4 py-2.5 border-b-2 border-green-500/50 bg-zinc-800",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded",
        title: "text-sm text-green-400 font-mono uppercase tracking-wider",
        content: "p-3.5 sm:p-5 lg:p-6 text-green-400",
      },
      minimal: {
        window: isDarkMode
          ? "bg-zinc-900/60 rounded-md border border-zinc-800"
          : "bg-zinc-50 rounded-md border border-zinc-200",
        header: isDarkMode
          ? "px-3 py-2 border-b border-zinc-800"
          : "px-3 py-2 border-b border-zinc-200",
        buttons: "hidden",
        button: "",
        title: "text-xs text-zinc-500 font-mono",
        content: "p-4",
      },
      glass: {
        window:
          "bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl",
        header: "px-4 py-2.5 border-b border-white/20 bg-white/5",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded-full",
        title: "text-sm text-white/80 font-mono",
        content: "p-3.5 sm:p-5 lg:p-6",
      },
      neon: {
        window:
          "bg-black/90 rounded-xl border-2 border-purple-500/50 shadow-[0_0_24px_rgba(168,85,247,0.35)]",
        header: "px-4 py-2.5 border-b-2 border-purple-500/40 bg-black/60",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded-full animate-pulse",
        title: "text-sm text-purple-400 font-mono uppercase tracking-widest",
        content: "p-3.5 sm:p-5 lg:p-6 text-purple-200",
      },
      matrix: {
        window:
          "bg-black rounded-xl border border-green-500/35 shadow-[0_0_20px_rgba(34,197,94,0.2)] overflow-hidden",
        header: "px-4 py-2.5 border-b border-green-500/30 bg-black/90",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded-full",
        title: "text-sm text-green-400 font-mono",
        content: "p-3.5 sm:p-5 lg:p-6 text-green-300 matrix-bg",
      },
      cyberpunk: {
        window:
          "bg-zinc-950/90 rounded-lg border-l-4 border-r-4 border-yellow-500 shadow-[0_0_24px_rgba(234,179,8,0.25)]",
        header: "px-4 py-2.5 border-b-2 border-yellow-500/40 bg-yellow-500/10",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded",
        title: "text-sm text-yellow-400 font-mono uppercase tracking-widest",
        content: "p-3.5 sm:p-5 lg:p-6 text-yellow-50",
      },
      gradient: {
        window:
          "bg-gradient-to-br from-purple-500/15 via-pink-500/15 to-red-500/15 backdrop-blur-lg rounded-xl border border-white/15 shadow-xl",
        header: "px-4 py-2.5 border-b border-white/10 bg-white/5",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded-full",
        title: "text-sm text-white/85 font-mono",
        content: "p-3.5 sm:p-5 lg:p-6 text-white/90",
      },
      vaporwave: {
        window:
          "bg-gradient-to-br from-pink-500/15 via-purple-500/15 to-blue-500/15 backdrop-blur-lg rounded-xl border-2 border-pink-400/30 shadow-xl",
        header:
          "px-4 py-2.5 border-b-2 border-pink-400/30 bg-gradient-to-r from-pink-500/10 to-purple-500/10",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded-full shadow-lg shadow-pink-500/50",
        title: "text-sm text-pink-300 font-mono tracking-widest",
        content: "p-3.5 sm:p-5 lg:p-6 text-pink-100",
      },
      paper: {
        window: "bg-stone-50 rounded-xl border border-stone-200 shadow-md",
        header: "px-4 py-2.5 bg-stone-100 border-b border-stone-200",
        buttons: "flex gap-2",
        button: "w-3 h-3 rounded-full shadow-sm",
        title: "text-sm text-stone-700 font-mono",
        content: "p-3.5 sm:p-5 lg:p-6 text-stone-800",
      },
    };

    const currentStyle = styles[style];

    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`${currentStyle.window} overflow-hidden transition-shadow duration-300 ${
          isActive ? `ring-1 ${theme.ringClass}/30` : ""
        }`}
      >
        <div
          className={`flex items-center justify-between ${currentStyle.header}`}
        >
          <span className={currentStyle.title}>{title}</span>
          <div className={currentStyle.buttons}>
            {style !== "minimal" && (
              <>
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`${currentStyle.button} ${getButtonColor(
                    style,
                    "close"
                  )}`}
                />
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`${currentStyle.button} ${getButtonColor(
                    style,
                    "minimize"
                  )}`}
                />
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`${currentStyle.button} ${getButtonColor(
                    style,
                    "maximize"
                  )}`}
                />
              </>
            )}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={style}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className={currentStyle.content}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    );
  };

  const highlightTextClass = (
    highlight?: string
  ): string => {
    if (!highlight) return "";
    switch (highlight) {
      case "primary":
        return `${theme.textClass} font-semibold`;
      case "blue":
        return "text-sky-400 font-semibold";
      case "yellow":
        return "text-amber-400 font-semibold";
      case "purple":
        return "text-purple-400 font-semibold";
      case "pink":
        return "text-pink-400 font-semibold";
      default:
        return "";
    }
  };

  const filteredSkills = SKILL_CATEGORIES.filter(
    (cat) => skillFilter === "all" || cat.filterGroup === skillFilter
  );

  const filteredProjects = PROJECTS.filter(
    (proj) =>
      projectFilter === "All" ||
      proj.tech.some((t) =>
        t.toLowerCase().includes(projectFilter.toLowerCase())
      )
  );

  const accentBadgeMap = {
    primary: {
      border: theme.borderClass,
      dot: theme.dotClass,
      text: theme.textClass,
      bgSoft: theme.bgSoftClass,
    },
    blue: {
      border: "border-sky-500/30",
      dot: "bg-sky-500",
      text: "text-sky-400",
      bgSoft: "bg-sky-500/10",
    },
    purple: {
      border: "border-purple-500/30",
      dot: "bg-purple-500",
      text: "text-purple-400",
      bgSoft: "bg-purple-500/10",
    },
    green: {
      border: "border-emerald-500/30",
      dot: "bg-emerald-500",
      text: "text-emerald-400",
      bgSoft: "bg-emerald-500/10",
    },
    yellow: {
      border: "border-amber-500/30",
      dot: "bg-amber-500",
      text: "text-amber-400",
      bgSoft: "bg-amber-500/10",
    },
  };

  const textMuted = isDarkMode ? "text-zinc-400" : "text-zinc-600";
  const textBody = isDarkMode ? "text-zinc-300" : "text-zinc-700";
  const textHeading = isDarkMode ? "text-white" : "text-zinc-900";

  return (
    <div
      className="min-h-screen relative overflow-x-hidden transition-colors duration-500"
      style={{
        background: isDarkMode
          ? `linear-gradient(135deg, #050507 0%, #09090d 55%, rgba(${theme.primaryRgb}, 0.08) 100%)`
          : `linear-gradient(135deg, #f8fafc 0%, #f1f5f9 60%, rgba(${theme.primaryRgb}, 0.08) 100%)`,
      }}
    >
      <ScrollProgress colorHex={theme.primaryHex} />
      <CyberGridBackground
        primaryRgb={theme.primaryRgb}
        isDarkMode={isDarkMode}
      />
      <FloatingCodeParticles
        primaryHex={theme.primaryHex}
        isDarkMode={isDarkMode}
      />
      <MouseSpotlight primaryRgb={theme.primaryRgb} isDarkMode={isDarkMode} />
      <StatusToast toast={toast} onClose={() => setToast(null)} />

      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center gap-4"
          >
            <motion.div
              animate={{ scale: [1, 1.12, 1], rotate: [0, 4, -4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="p-4 rounded-2xl border border-green-500/30 bg-green-500/10"
            >
              <Terminal className="text-green-400 w-10 h-10" />
            </motion.div>
            <p className="font-mono text-xs tracking-widest uppercase text-zinc-400">
              Initializing portfolio...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <BackToTop primaryHex={theme.primaryHex} isDarkMode={isDarkMode} />

      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors ${
          isDarkMode
            ? "bg-zinc-950/75 border-zinc-800/70"
            : "bg-white/80 border-zinc-200"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5"
        >
          <div className="flex justify-between items-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#home")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2.5 group"
            >
              <div
                className={`p-1.5 rounded-lg border ${theme.borderClass} ${theme.bgSoftClass}`}
              >
                <Terminal className={`w-5 h-5 ${theme.textClass}`} />
              </div>
              <span
                className={`font-mono text-sm font-semibold tracking-tight ${textHeading}`}
              >
                ramshad<span className={theme.textClass}>.dev</span>
              </span>
            </a>

            <button
              className={`md:hidden p-2 rounded-lg ${textMuted}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <ChevronDown
                className={`w-5 h-5 transform transition-transform ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <ul
              className={`md:flex items-center md:gap-4 lg:gap-6 ${
                isMenuOpen
                  ? `flex flex-col items-stretch gap-3 absolute top-full left-0 right-0 p-5 border-b shadow-2xl ${
                      isDarkMode
                        ? "bg-zinc-950/95 border-zinc-800"
                        : "bg-white/95 border-zinc-200"
                    } md:flex-row md:items-center md:relative md:border-none md:bg-transparent md:p-0 md:shadow-none`
                  : "hidden"
              }`}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeWindow === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector(`#${item.id}`)
                          ?.scrollIntoView({ behavior: "smooth" });
                        setIsMenuOpen(false);
                      }}
                      className={`relative block md:inline-block text-sm md:text-xs lg:text-sm uppercase tracking-wider font-medium transition-colors py-1.5 md:py-1 ${
                        isActive
                          ? theme.textClass
                          : `${textMuted} ${theme.textHoverClass}`
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="activeNavUnderline"
                          className={`absolute -bottom-1 left-0 right-0 h-0.5 ${theme.bgClass}`}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}

              {PROFILE.resumeUrl && (
                <li>
                  <motion.a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-2 px-4 py-2 ${theme.bgClass} text-black font-semibold text-sm rounded-full hover:opacity-90 transition-opacity`}
                  >
                    <FileText className="w-4 h-4" />
                    Resume
                  </motion.a>
                </li>
              )}

              <li>
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`p-2 rounded-full border transition-colors ${
                    isDarkMode
                      ? "border-zinc-800 text-zinc-300 hover:border-zinc-600"
                      : "border-zinc-300 text-zinc-700 hover:border-zinc-400"
                  }`}
                  aria-label="Toggle color mode"
                >
                  {isDarkMode ? (
                    <Sun className="w-4 h-4" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        {/* HERO SECTION */}
        <section
          id="home"
          className="min-h-screen flex flex-col items-center justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 relative text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-4xl mx-auto"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono mb-6 ${theme.borderClass} ${theme.bgSoftClass} ${
                isDarkMode ? theme.textClass : "text-zinc-800"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.dotClass}`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${theme.dotClass}`}
                />
              </span>
              {PROFILE.statusBadge}
            </motion.div>

            {/* Name Heading */}
            <h1
              className={`text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight mb-4 sm:mb-5 leading-tight ${textHeading}`}
            >
              Hi, I&apos;m{" "}
              <span
                className="bg-clip-text text-transparent animate-shimmer"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${theme.primaryHex}, #38bdf8, #a855f7, ${theme.primaryHex})`,
                }}
              >
                {PROFILE.name}
              </span>
            </h1>

            {/* Typewriter Role */}
            <div
              className={`text-base sm:text-xl md:text-2xl font-mono mb-5 sm:mb-6 min-h-[2.25rem] px-2 ${
                isDarkMode ? theme.textClass : "text-zinc-700"
              }`}
            >
              <span className="opacity-60 mr-2">&gt;</span>
              <TypeAnimation
                sequence={HERO_ROLES}
                wrapper="span"
                speed={55}
                repeat={Infinity}
              />
            </div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={`text-base sm:text-lg max-w-2xl mx-auto mb-9 leading-relaxed ${textMuted}`}
            >
              {PROFILE.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12 px-4 sm:px-0"
            >
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full sm:w-auto justify-center inline-flex items-center gap-2 ${theme.bgClass} text-black font-bold py-3 px-7 rounded-full shadow-lg transition-all`}
                style={{ boxShadow: theme.shadowStyle }}
              >
                <Mail className="w-4 h-4" />
                Get in Touch
              </motion.a>

              {PROFILE.resumeUrl ? (
                <motion.a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full sm:w-auto justify-center inline-flex items-center gap-2 py-3 px-7 rounded-full border-2 font-bold transition-colors ${theme.borderStrongClass} ${
                    isDarkMode ? theme.textClass : "text-zinc-900"
                  } hover:bg-white/5`}
                >
                  <FileText className="w-4 h-4" />
                  View Resume
                </motion.a>
              ) : (
                <motion.a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#projects")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full sm:w-auto justify-center inline-flex items-center gap-2 py-3 px-7 rounded-full border-2 font-bold transition-colors ${theme.borderStrongClass} ${
                    isDarkMode ? theme.textClass : "text-zinc-900"
                  } hover:bg-white/5`}
                >
                  <Code2 className="w-4 h-4" />
                  View Projects
                </motion.a>
              )}
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto mb-10"
            >
              {HERO_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className={`p-3.5 rounded-xl border backdrop-blur-sm ${
                    isDarkMode
                      ? "bg-zinc-900/50 border-zinc-800/80"
                      : "bg-white/75 border-zinc-200 shadow-sm"
                  }`}
                >
                  <div
                    className={`text-lg md:text-xl font-bold font-mono ${
                      isDarkMode ? theme.textClass : "text-zinc-900"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className={`text-xs mt-0.5 ${textMuted}`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex justify-center gap-5"
            >
              {[
                ...(PROFILE.github
                  ? [{ icon: Github, href: PROFILE.github, label: "GitHub" }]
                  : []),
                ...(PROFILE.linkedin
                  ? [{ icon: Linkedin, href: PROFILE.linkedin, label: "LinkedIn" }]
                  : []),
                ...(PROFILE.leetcode
                  ? [{ icon: Code2, href: PROFILE.leetcode, label: "LeetCode" }]
                  : []),
                {
                  icon: Mail,
                  href: `mailto:${PROFILE.email}`,
                  label: "Email",
                },
                {
                  icon: Phone,
                  href: PROFILE.phoneHref,
                  label: "Phone",
                },
                {
                  icon: MessageCircle,
                  href: PROFILE.whatsappHref,
                  label: "WhatsApp",
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  className={`p-2.5 rounded-xl border transition-colors ${
                    isDarkMode
                      ? "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white"
                      : "bg-white border-zinc-200 text-zinc-600 hover:text-black shadow-sm"
                  }`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
            {/* Tech Stack Marquee */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78 }}
              className="mt-10"
            >
              <TechMarquee
                items={[
                  "Laravel",
                  "PHP",
                  "MySQL",
                  "React.js",
                  "Node.js",
                  "CodeIgniter",
                  "RESTful APIs",
                  "Webhooks",
                  "Firebase (FCM)",
                  "Google Maps API",
                  "Bootstrap",
                  "AWS",
                ]}
                isDarkMode={isDarkMode}
                primaryHex={theme.primaryHex}
              />
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-14"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="flex flex-col items-center gap-1.5"
            >
              <span className={`text-xs font-mono ${textMuted}`}>
                Scroll to explore
              </span>
              <ChevronDown className={`w-5 h-5 ${theme.textClass}`} />
            </motion.div>
          </motion.div>
        </section>

        {/* ABOUT & SKILLS SECTION */}
        <section id="about" className="py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span
              className={`text-xs font-mono uppercase tracking-widest ${theme.textClass}`}
            >
              &lt;Profile /&gt;
            </span>
            <h2 className={`text-3xl md:text-4xl font-bold mt-2 ${textHeading}`}>
              About Me &amp; Technical Skills
            </h2>
            <SectionDivider primaryHex={theme.primaryHex} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 items-start">
            {/* Left column: About + Languages */}
            <div className="space-y-6">
              <Window title="about-me.txt" isActive>
                <div className="font-mono text-sm space-y-2.5">
                  {ABOUT_LINES.map((line, idx) => (
                    <motion.div
                      key={line.num}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.04 }}
                      className={`flex gap-3.5 items-start p-2 rounded-lg transition-colors ${
                        isDarkMode
                          ? "hover:bg-zinc-800/50 text-zinc-300"
                          : "hover:bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      <span className="text-zinc-500 select-none text-xs pt-0.5">
                        {line.num}
                      </span>
                      <span className="leading-relaxed min-w-0 break-words">
                        {line.segments.map((seg, i) => (
                          <span
                            key={i}
                            className={highlightTextClass(seg.highlight)}
                          >
                            {seg.text}
                          </span>
                        ))}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </Window>

              <Window title="languages.json">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Globe className={`w-5 h-5 ${theme.textClass}`} />
                    <span className={`font-semibold text-sm ${textHeading}`}>
                      Languages Spoken
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {PROFILE.languages.map((lang) => (
                      <motion.div
                        key={lang.name}
                        whileHover={{ scale: 1.02 }}
                        className={`px-3 py-2 rounded-lg border ${theme.borderClass} ${theme.bgSoftClass}`}
                      >
                        <div
                          className={`text-xs font-mono font-semibold ${
                            isDarkMode ? "text-zinc-100" : "text-zinc-900"
                          }`}
                        >
                          {lang.name}
                        </div>
                        <div className={`text-[11px] mt-0.5 ${textMuted}`}>
                          {lang.level}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Window>

              <Window title="achievements.md">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className={`w-4 h-4 ${theme.textClass}`} />
                    <span
                      className={`text-xs font-mono uppercase tracking-wider ${textMuted}`}
                    >
                      Highlights &amp; Activities
                    </span>
                  </div>
                  {ACHIEVEMENTS.map((item, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 4 }}
                      className={`flex items-start gap-3 p-3 rounded-xl border transition-colors ${
                        isDarkMode
                          ? "bg-zinc-900/40 border-zinc-800/70 hover:border-zinc-700"
                          : "bg-zinc-50 border-zinc-200 hover:border-zinc-300"
                      }`}
                    >
                      <span className="text-xl select-none">{item.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className={`text-sm font-semibold ${textHeading}`}>
                            {item.title}
                          </h4>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${theme.bgSoftClass} ${theme.textClass}`}
                          >
                            {item.tag}
                          </span>
                        </div>
                        <p className={`text-xs mt-1 leading-relaxed ${textMuted}`}>
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Window>
            </div>

            {/* Right column: Interactive Skills */}
            <Window title="skills.json">
              <div className="space-y-6">
                {/* Category Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                  {SKILL_FILTERS.map((tab) => {
                    const active = skillFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setSkillFilter(tab.id)}
                        className={`relative px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                          active
                            ? "text-black font-semibold"
                            : `${textMuted} hover:text-white`
                        }`}
                      >
                        {active && (
                          <motion.div
                            layoutId="skillFilterPill"
                            className={`absolute inset-0 rounded-lg ${theme.bgClass}`}
                            transition={{
                              type: "spring",
                              stiffness: 350,
                              damping: 28,
                            }}
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="popLayout">
                  <div className="space-y-5">
                    {filteredSkills.map((category) => (
                      <motion.div
                        key={category.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        className={`p-4 rounded-xl border ${
                          isDarkMode
                            ? "bg-zinc-900/45 border-zinc-800/80"
                            : "bg-zinc-50 border-zinc-200"
                        }`}
                      >
                        <h3
                          className={`text-sm font-semibold mb-3 flex items-center gap-2 ${textHeading}`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${category.dotClass}`}
                          />
                          {category.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {category.items.map((skill, skillIdx) => (
                            <motion.span
                              key={skill}
                              initial={{ opacity: 0, scale: 0.85 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                delay: skillIdx * 0.03,
                                type: "spring",
                                stiffness: 320,
                                damping: 22,
                              }}
                              whileHover={{ scale: 1.08, y: -2 }}
                              whileTap={{ scale: 0.96 }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-default transition-colors ${
                                isDarkMode
                                  ? "bg-zinc-800/75 border-zinc-700/70 text-zinc-200 hover:border-zinc-500"
                                  : "bg-white border-zinc-200 text-zinc-800 hover:border-zinc-400 shadow-sm"
                              }`}
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>
              </div>
            </Window>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span
              className={`text-xs font-mono uppercase tracking-widest ${theme.textClass}`}
            >
              &lt;Builds /&gt;
            </span>
            <h2 className={`text-3xl md:text-4xl font-bold mt-2 ${textHeading}`}>
              Featured Projects
            </h2>
            <SectionDivider primaryHex={theme.primaryHex} />
          </motion.div>

          {/* Tech Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {PROJECT_FILTERS.map((tech) => {
              const active = projectFilter === tech;
              return (
                <motion.button
                  key={tech}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setProjectFilter(tech)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all ${
                    active
                      ? `${theme.bgClass} text-black font-semibold border-transparent`
                      : isDarkMode
                      ? "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white"
                      : "bg-white border-zinc-200 text-zinc-600 hover:text-black"
                  }`}
                >
                  {tech}
                </motion.button>
              );
            })}
          </div>

          <Window title="projects.json" isActive>
            <motion.div layout className="grid md:grid-cols-2 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                  >
                    <SpotlightCard
                      primaryRgb={theme.primaryRgb}
                      isDarkMode={isDarkMode}
                      className="p-5 h-full"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-xs font-mono px-2 py-0.5 rounded ${theme.bgSoftClass} ${theme.textClass}`}
                          >
                            {project.id}
                          </span>
                          <span className={`text-xs font-mono ${textMuted}`}>
                            {project.category}
                          </span>
                        </div>
                        <span className={`text-xs font-mono ${textMuted}`}>
                          {project.year}
                        </span>
                      </div>

                      <h3
                        className={`text-lg md:text-xl font-bold mb-1 ${textHeading}`}
                      >
                        {project.title}
                      </h3>
                      <p className={`text-xs font-mono mb-3 ${theme.textClass}`}>
                        {project.subtitle}
                      </p>

                      <p
                        className={`text-sm leading-relaxed mb-4 ${textMuted}`}
                      >
                        {project.description}
                      </p>

                      <ul className="space-y-1.5 mb-4">
                        {project.highlights.map((hl, i) => (
                          <li
                            key={i}
                            className={`flex items-start gap-2 text-xs ${textBody}`}
                          >
                            <Sparkles
                              className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${theme.textClass}`}
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/50">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                              isDarkMode
                                ? "bg-zinc-800/70 border-zinc-700/70 text-zinc-300"
                                : "bg-zinc-100 border-zinc-200 text-zinc-700"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </Window>
        </section>

        {/* CAREER JOURNEY SECTION */}
        <section id="career" className="py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span
                className={`text-xs font-mono uppercase tracking-widest ${theme.textClass}`}
              >
                &lt;Experience /&gt;
              </span>
              <h2 className={`text-3xl md:text-4xl font-bold mt-1 ${textHeading}`}>
                Career Journey
              </h2>
            </div>

            {PROFILE.resumeUrl && (
              <motion.a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border font-mono text-xs md:text-sm transition-colors ${theme.borderClass} ${theme.bgSoftClass} ${
                  isDarkMode ? theme.textClass : "text-zinc-900"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>RamshadC_Resume.pdf</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            )}
          </div>

          <Window title="career.json" isActive={activeWindow === "career"}>
            <div className="space-y-10">
              {CAREER_TIMELINE.map((job, idx) => {
                const badgeColors = accentBadgeMap[job.accent];
                return (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ delay: idx * 0.08 }}
                    className={`relative pl-5 sm:pl-7 border-l-2 ${badgeColors.border}`}
                  >
                    <div className="absolute -left-[9px] top-1">
                      <span
                        className={`block w-4 h-4 rounded-full ${badgeColors.dot} ring-4 ${
                          isDarkMode ? "ring-zinc-950" : "ring-white"
                        }`}
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className={`text-xl font-bold ${textHeading}`}>
                            {job.role}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${badgeColors.bgSoft} ${badgeColors.text}`}
                          >
                            {job.badge}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-xs md:text-sm ${badgeColors.text}`}
                        >
                          {job.period}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className={`font-semibold ${textBody}`}>
                          {job.company}
                        </span>
                        {job.location && (
                          <>
                            <span className="text-zinc-500">•</span>
                            <span className={textMuted}>{job.location}</span>
                          </>
                        )}
                      </div>

                      <ul className={`space-y-2 text-sm ${textMuted}`}>
                        {job.highlights.map((point, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className={`${badgeColors.text} mt-0.5`}>
                              →
                            </span>
                            <span className="leading-relaxed min-w-0 break-words">{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {job.tech.map((t) => (
                          <span
                            key={t}
                            className={`px-2.5 py-1 rounded-full text-xs font-mono ${
                              isDarkMode
                                ? "bg-zinc-800/70 text-zinc-300"
                                : "bg-zinc-100 text-zinc-700"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Window>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span
              className={`text-xs font-mono uppercase tracking-widest ${theme.textClass}`}
            >
              &lt;Academics /&gt;
            </span>
            <h2 className={`text-3xl md:text-4xl font-bold mt-2 ${textHeading}`}>
              Education
            </h2>
            <SectionDivider primaryHex={theme.primaryHex} />
          </motion.div>

          <Window title="education.json" isActive={activeWindow === "education"}>
            <div className="space-y-9">
              {EDUCATION_TIMELINE.map((edu, idx) => {
                const badgeColors = accentBadgeMap[edu.accent];
                return (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.07 }}
                    className={`relative pl-5 sm:pl-7 border-l-2 ${badgeColors.border}`}
                  >
                    <div className="absolute -left-[9px] top-1">
                      <span
                        className={`block w-4 h-4 rounded-full ${badgeColors.dot} ring-4 ${
                          isDarkMode ? "ring-zinc-950" : "ring-white"
                        }`}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className={`text-lg md:text-xl font-bold flex items-center gap-2 ${textHeading}`}
                        >
                          <GraduationCap
                            className={`w-5 h-5 ${badgeColors.text}`}
                          />
                          {edu.degree}
                        </h3>
                        {edu.period && (
                          <span
                            className={`font-mono text-xs md:text-sm ${badgeColors.text}`}
                          >
                            {edu.period}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className={`font-medium ${textBody}`}>
                          {edu.institution}
                        </span>
                        <span className="text-zinc-500">•</span>
                        <span className={textMuted}>{edu.location}</span>
                      </div>

                      {edu.highlights && (
                        <ul className={`space-y-1.5 text-sm pt-1 ${textMuted}`}>
                          {edu.highlights.map((hl, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className={badgeColors.text}>→</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Window>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span
              className={`text-xs font-mono uppercase tracking-widest ${theme.textClass}`}
            >
              &lt;Connect /&gt;
            </span>
            <h2 className={`text-3xl md:text-4xl font-bold mt-2 ${textHeading}`}>
              Get In Touch
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <Window title="contact-form.jsx" isActive>
              <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
                <input
                  type="hidden"
                  name="time"
                  value={new Date().toLocaleString()}
                />

                <div>
                  <label className={`block text-xs font-mono mb-1.5 ${textMuted}`}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      isDarkMode
                        ? "bg-zinc-900/80 border-zinc-700 text-white focus:border-zinc-400"
                        : "bg-white border-zinc-300 text-zinc-900 focus:border-zinc-600"
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-mono mb-1.5 ${textMuted}`}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your.email@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      isDarkMode
                        ? "bg-zinc-900/80 border-zinc-700 text-white focus:border-zinc-400"
                        : "bg-white border-zinc-300 text-zinc-900 focus:border-zinc-600"
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-mono mb-1.5 ${textMuted}`}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      isDarkMode
                        ? "bg-zinc-900/80 border-zinc-700 text-white focus:border-zinc-400"
                        : "bg-white border-zinc-300 text-zinc-900 focus:border-zinc-600"
                    }`}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full inline-flex items-center justify-center gap-2 ${theme.bgClass} text-black font-bold py-3 rounded-lg transition-opacity disabled:opacity-60`}
                >
                  <Send className="w-4 h-4" />
                  {isSending ? "Sending..." : "Send Message"}
                </motion.button>
              </form>

              <div
                className={`pt-4 border-t mt-5 ${
                  isDarkMode ? "border-zinc-800" : "border-zinc-200"
                }`}
              >
                <div className={`flex items-center gap-2 text-xs font-mono ${textMuted}`}>
                  <Clock className="w-4 h-4" />
                  <span>Usually responds within 24 hours</span>
                </div>
              </div>
            </Window>

            <Window title="me-online.sh">
              <div className="space-y-6">
                <div className="space-y-3">
                  {[
                    {
                      icon: Mail,
                      label: PROFILE.email,
                      href: `mailto:${PROFILE.email}`,
                    },
                    {
                      icon: Phone,
                      label: PROFILE.phone,
                      href: PROFILE.phoneHref,
                    },
                    {
                      icon: MessageCircle,
                      label: PROFILE.whatsapp,
                      href: PROFILE.whatsappHref,
                    },
                    {
                      icon: MapPin,
                      label: PROFILE.location,
                      href: null,
                    },
                  ].map((contact, index) => (
                    <motion.div
                      key={index}
                      whileHover={contact.href ? { x: 4 } : {}}
                      className={`group flex items-center gap-3.5 p-2.5 rounded-lg transition-colors ${
                        contact.href
                          ? isDarkMode
                            ? "hover:bg-zinc-800/60"
                            : "hover:bg-zinc-100"
                          : ""
                      }`}
                    >
                      <contact.icon
                        className={`w-5 h-5 ${textMuted} ${
                          contact.href ? theme.textHoverClass : ""
                        } transition-colors`}
                      />
                      {contact.href ? (
                        <a
                          href={contact.href}
                          className={`text-sm break-all ${textBody} ${theme.textHoverClass} transition-colors`}
                        >
                          {contact.label}
                        </a>
                      ) : (
                        <span className={`text-sm ${textBody}`}>
                          {contact.label}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>

                {[
                  ...(PROFILE.github
                    ? [{ icon: Github, label: PROFILE.github, href: PROFILE.github }]
                    : []),
                  ...(PROFILE.linkedin
                    ? [{ icon: Linkedin, label: PROFILE.linkedin, href: PROFILE.linkedin }]
                    : []),
                  ...(PROFILE.leetcode
                    ? [{ icon: Code2, label: PROFILE.leetcode, href: PROFILE.leetcode }]
                    : []),
                  ...(PROFILE.website
                    ? [{ icon: Layers, label: PROFILE.website, href: PROFILE.website }]
                    : []),
                ].length > 0 && (
                  <div
                    className={`pt-4 border-t space-y-3 ${
                      isDarkMode ? "border-zinc-800" : "border-zinc-200"
                    }`}
                  >
                    {[
                      ...(PROFILE.github
                        ? [{ icon: Github, label: PROFILE.github, href: PROFILE.github }]
                        : []),
                      ...(PROFILE.linkedin
                        ? [{ icon: Linkedin, label: PROFILE.linkedin, href: PROFILE.linkedin }]
                        : []),
                      ...(PROFILE.leetcode
                        ? [{ icon: Code2, label: PROFILE.leetcode, href: PROFILE.leetcode }]
                        : []),
                      ...(PROFILE.website
                        ? [{ icon: Layers, label: PROFILE.website, href: PROFILE.website }]
                        : []),
                    ].map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 4 }}
                        className={`group flex items-center gap-3.5 p-2.5 rounded-lg transition-colors ${
                          isDarkMode
                            ? "hover:bg-zinc-800/60"
                            : "hover:bg-zinc-100"
                        }`}
                      >
                        <social.icon
                          className={`w-5 h-5 ${textMuted} ${theme.textHoverClass} transition-colors`}
                        />
                        <span
                          className={`text-sm break-all ${textBody} ${theme.textHoverClass} transition-colors`}
                        >
                          {social.label}
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 ml-auto ${textMuted} ${theme.textHoverClass} transition-colors`}
                        />
                      </motion.a>
                    ))}
                  </div>
                )}

                <div
                  className={`pt-4 border-t ${
                    isDarkMode ? "border-zinc-800" : "border-zinc-200"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-3">
                    <span
                      className={`px-2.5 py-1 rounded-full border ${theme.borderClass} ${theme.bgSoftClass} ${textBody}`}
                    >
                      Nationality: {PROFILE.nationality}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full border ${theme.borderClass} ${theme.bgSoftClass} ${textBody}`}
                    >
                      Visa: {PROFILE.visaStatus}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full border ${theme.borderClass} ${theme.bgSoftClass} ${textBody}`}
                    >
                      Availability: {PROFILE.availability}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 p-2">
                    <div className="relative flex h-3 w-3">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.dotClass}`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-3 w-3 ${theme.dotClass}`}
                      />
                    </div>
                    <span className={`text-sm font-mono ${textBody}`}>
                      Available immediately for PHP Laravel &amp; full-stack roles
                    </span>
                  </div>
                </div>
              </div>
            </Window>
          </div>
        </section>
      </main>

      <footer
        className={`relative z-10 border-t py-8 backdrop-blur-sm ${
          isDarkMode
            ? "bg-zinc-950/80 border-zinc-800/80"
            : "bg-white/80 border-zinc-200"
        }`}
      >
        <div className="container mx-auto px-6 text-center">
          <p className={`text-sm font-mono ${textMuted}`}>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React,
            TypeScript &amp; Framer Motion.
          </p>
        </div>
      </footer>

      <Analytics />
    </div>
  );
}
