import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp, CheckCircle2, AlertCircle, X } from "lucide-react";

/**
 * Top scroll progress bar driven by framer-motion useScroll + useSpring
 */
export function ScrollProgress({ colorHex }: { colorHex: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left pointer-events-none"
      style={{
        scaleX,
        background: `linear-gradient(90deg, ${colorHex}, #38bdf8, #a855f7)`,
        boxShadow: `0 0 10px ${colorHex}`,
      }}
    />
  );
}

/**
 * Subtle cursor-following radial spotlight for dark mode depth
 */
export function MouseSpotlight({
  primaryRgb,
  isDarkMode,
}: {
  primaryRgb: string;
  isDarkMode: boolean;
}) {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  if (!isDarkMode) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(${primaryRgb}, 0.1), transparent 70%)`,
      }}
    />
  );
}

/**
 * Ambient cyber dot-grid and floating gradient orbs
 */
export function CyberGridBackground({
  primaryRgb,
  isDarkMode,
}: {
  primaryRgb: string;
  isDarkMode: boolean;
}) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDarkMode
            ? `radial-gradient(rgba(${primaryRgb}, 0.14) 1px, transparent 1px)`
            : `radial-gradient(rgba(${primaryRgb}, 0.18) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, black 40%, transparent 100%)",
        }}
      />

      <div
        className="absolute -top-32 -left-24 w-96 h-96 rounded-full blur-3xl animate-float-slow opacity-25"
        style={{ background: `rgba(${primaryRgb}, 0.25)` }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl animate-float-slow-delayed opacity-20"
        style={{ background: "rgba(56, 189, 248, 0.2)" }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full blur-3xl animate-float-slow opacity-15"
        style={{ background: "rgba(168, 85, 247, 0.22)" }}
      />
    </div>
  );
}

const CODE_PARTICLES = [
  { symbol: "{ }", x: "8%", y: "18%", delay: 0, dur: 11 },
  { symbol: "</>", x: "88%", y: "15%", delay: 1.2, dur: 13 },
  { symbol: "=>", x: "14%", y: "62%", delay: 2.1, dur: 10 },
  { symbol: "API", x: "84%", y: "55%", delay: 0.7, dur: 12 },
  { symbol: "[ ]", x: "22%", y: "82%", delay: 1.8, dur: 14 },
  { symbol: "SQL", x: "76%", y: "80%", delay: 2.5, dur: 11 },
];

/**
 * Subtle drifting code symbols in the background
 */
export function FloatingCodeParticles({
  primaryHex,
  isDarkMode,
}: {
  primaryHex: string;
  isDarkMode: boolean;
}) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none hidden md:block">
      {CODE_PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0 }}
          animate={{
            opacity: isDarkMode ? [0.06, 0.16, 0.06] : [0.08, 0.18, 0.08],
            y: [0, -28, 0],
            x: [0, idx % 2 === 0 ? 12 : -12, 0],
            rotate: [0, idx % 2 === 0 ? 6 : -6, 0],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute font-mono text-sm font-bold"
          style={{ left: p.x, top: p.y, color: primaryHex }}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  );
}

/**
 * Infinite smooth marquee ribbon for tech stack badges
 */
export function TechMarquee({
  items,
  isDarkMode,
  primaryHex,
}: {
  items: string[];
  isDarkMode: boolean;
  primaryHex: string;
}) {
  const loopItems = [...items, ...items];

  return (
    <div className="relative w-full max-w-[calc(100vw-2rem)] sm:max-w-xl md:max-w-3xl lg:max-w-4xl mx-auto overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
        whileHover={{ transition: { duration: 60 } }}
      >
        {loopItems.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border shrink-0 ${
              isDarkMode
                ? "bg-zinc-900/70 border-zinc-800 text-zinc-300"
                : "bg-white/80 border-zinc-200 text-zinc-700 shadow-sm"
            }`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: primaryHex }}
            />
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Animated expanding gradient divider for section headers
 */
export function SectionDivider({ primaryHex }: { primaryHex: string }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="h-[2px] w-24 mx-auto mt-3 rounded-full origin-center"
      style={{
        background: `linear-gradient(90deg, transparent, ${primaryHex}, transparent)`,
      }}
    />
  );
}

/**
 * Floating Back-to-Top button that appears after scrolling down
 */
export function BackToTop({
  primaryHex,
  isDarkMode,
}: {
  primaryHex: string;
  isDarkMode: boolean;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className={`fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 p-2.5 sm:p-3 rounded-full shadow-lg backdrop-blur-md border transition-colors ${
            isDarkMode
              ? "bg-zinc-900/90 text-white border-zinc-700 hover:border-zinc-500"
              : "bg-white/90 text-zinc-900 border-zinc-300 hover:border-zinc-500"
          }`}
          style={{ boxShadow: `0 0 20px ${primaryHex}33` }}
        >
          <ArrowUp className="w-5 h-5" style={{ color: primaryHex }} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/**
 * Animated toast banner for contact form feedback
 */
export function StatusToast({
  toast,
  onClose,
}: {
  toast: { type: "success" | "error"; message: string } | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-3 px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md max-w-[92vw] ${
            toast.type === "success"
              ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-200"
              : "bg-red-950/90 border-red-500/40 text-red-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-white/10 transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Card with 3D perspective tilt, diagonal sheen sweep, and radial border glow
 */
export function SpotlightCard({
  children,
  className = "",
  primaryRgb,
  isDarkMode,
}: {
  children: React.ReactNode;
  className?: string;
  primaryRgb: string;
  isDarkMode: boolean;
}) {
  const [hoverPos, setHoverPos] = useState<{
    x: number;
    y: number;
    rx: number;
    ry: number;
  } | null>(null);

  return (
    <motion.div
      onMouseMove={(e) => {
        if (window.matchMedia("(hover: none)").matches) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y - rect.height / 2) / rect.height) * -5;
        const ry = ((x - rect.width / 2) / rect.width) * 5;
        setHoverPos({ x, y, rx, ry });
      }}
      onMouseLeave={() => setHoverPos(null)}
      animate={{
        rotateX: hoverPos ? hoverPos.rx : 0,
        rotateY: hoverPos ? hoverPos.ry : 0,
        y: hoverPos ? -5 : 0,
      }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
      className={`group relative rounded-xl border overflow-hidden transition-colors duration-300 ${
        isDarkMode
          ? "bg-zinc-900/60 border-zinc-800/80 hover:border-zinc-600"
          : "bg-white/85 border-zinc-200 hover:border-zinc-300 shadow-sm"
      } ${className}`}
    >
      {hoverPos && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(300px circle at ${hoverPos.x}px ${hoverPos.y}px, rgba(${primaryRgb}, 0.16), transparent 70%)`,
          }}
        />
      )}
      {/* Subtle diagonal shine sweep on hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
