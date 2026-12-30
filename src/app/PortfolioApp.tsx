"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/palette/CommandPalette";
import { TerminalOverlay } from "@/components/terminal/TerminalOverlay";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { getProjectBySlug } from "@/lib/content";
import { getRouteTitle } from "@/lib/routes";
import { applyMotion } from "@/lib/motion-preference";
import { applyTheme } from "@/lib/theme";
import { registerPortfolioWebMcpTools } from "@/lib/webmcp";
import { UI_EVENTS } from "@/lib/ui-events";
import { AboutPage } from "@/views/AboutPage";
import { CaseStudyPage } from "@/views/CaseStudyPage";
import { HomePage } from "@/views/HomePage";
import { NotFoundPage } from "@/views/NotFoundPage";
import { OpenSourcePage } from "@/views/OpenSourcePage";
import { TalksPage } from "@/views/TalksPage";
import { WorkPage } from "@/views/WorkPage";

interface ToastState {
  id: number;
  message: string;
}

export function PortfolioApp() {
  const route = useHashRoute();
  const { effective } = useMotionPreference();
  const reducedMotion = effective !== "standard";

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const previousPathRef = useRef<string | null>(null);
  const mountedRef = useRef(false);
  const toastIdRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    applyTheme();
    applyMotion();
  }, []);

  useEffect(() => {
    void registerPortfolioWebMcpTools();
  }, []);

  const title = getRouteTitle(route);

  useEffect(() => {
    const applyTitle = () => {
      if (document.title !== title) document.title = title;
    };

    applyTitle();
    const timer = window.setTimeout(applyTitle, 0);
    const lateTimer = window.setTimeout(applyTitle, 120);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(lateTimer);
    };
  }, [title]);

  useEffect(() => {
    const isPathChange = previousPathRef.current !== route.path;
    previousPathRef.current = route.path;

    if (isPathChange) {
      setAnnouncement(`${title} loaded`);

      if (mountedRef.current) {
        setPaletteOpen(false);
        setTerminalOpen(false);
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        mainRef.current?.focus({ preventScroll: true });
      } else {
        mountedRef.current = true;
      }
    }

    const targetId =
      route.name === "caseStudy" && route.query.section
        ? `section-${route.query.section}`
        : route.query.to ?? null;

    if (!targetId) return;

    const behavior: ScrollBehavior =
      isPathChange || reducedMotion ? "auto" : "smooth";
    const target = document.getElementById(targetId);

    target?.scrollIntoView({
      behavior,
      block: "start",
    });
  }, [
    route,
    title,
    reducedMotion,
  ]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((open) => !open);
        return;
      }

      if (event.ctrlKey && event.key === "`") {
        event.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen((open) => !open);
      }
    }

    function handleOpenPalette() {
      setTerminalOpen(false);
      setPaletteOpen(true);
    }

    function handleOpenTerminal() {
      setPaletteOpen(false);
      setTerminalOpen(true);
    }

    function handleCloseOverlays() {
      setPaletteOpen(false);
      setTerminalOpen(false);
    }

    function handleToast(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      if (typeof detail !== "string" || !detail) return;

      toastIdRef.current += 1;
      setToast({ id: toastIdRef.current, message: detail });

      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 2600);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(UI_EVENTS.openPalette, handleOpenPalette);
    window.addEventListener(UI_EVENTS.openTerminal, handleOpenTerminal);
    window.addEventListener(UI_EVENTS.closeOverlays, handleCloseOverlays);
    window.addEventListener(UI_EVENTS.toast, handleToast);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(UI_EVENTS.openPalette, handleOpenPalette);
      window.removeEventListener(UI_EVENTS.openTerminal, handleOpenTerminal);
      window.removeEventListener(UI_EVENTS.closeOverlays, handleCloseOverlays);
      window.removeEventListener(UI_EVENTS.toast, handleToast);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0,
      );
      setShowScrollTop(window.scrollY > 560);
    }

    function scheduleUpdate() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateProgress);
    }

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [route.path]);

  function handleSkip(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    mainRef.current?.focus();
  }

  function handleScrollTop() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
    mainRef.current?.focus({ preventScroll: true });
  }

  const project =
    route.name === "caseStudy" && route.slug
      ? getProjectBySlug(route.slug)
      : undefined;

  let view;
  let viewKey: string;

  if (route.name === "home") {
    view = <HomePage />;
    viewKey = "home";
  } else if (route.name === "work") {
    view = <WorkPage query={route.query} />;
    viewKey = "work";
  } else if (route.name === "caseStudy") {
    viewKey = `case-${route.slug}`;
    if (project) {
      view = (
        <CaseStudyPage
          key={`${project.slug}-${route.query.section ?? "overview"}`}
          project={project}
          query={route.query}
        />
      );
    } else {
      view = <NotFoundPage path={route.path} missingCaseStudy />;
    }
  } else if (route.name === "openSource") {
    view = <OpenSourcePage />;
    viewKey = "open-source";
  } else if (route.name === "talks") {
    view = <TalksPage />;
    viewKey = "talks";
  } else if (route.name === "about") {
    view = <AboutPage />;
    viewKey = "about";
  } else {
    view = <NotFoundPage path={route.path} />;
    viewKey = `not-found-${route.path}`;
  }

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={handleSkip}>
        Skip to content
      </a>

      <div className="ambient-grid" aria-hidden="true" />

      <Header route={route} />

      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <main
        id="main-content"
        ref={mainRef}
        className="main-content"
        tabIndex={-1}
      >
        <div key={viewKey} className="view-transition">
          {view}
        </div>
      </main>

      <Footer />

      {showScrollTop ? (
        <button
          type="button"
          className="scroll-top"
          onClick={handleScrollTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={16} strokeWidth={1.9} aria-hidden="true" />
          <span>Top</span>
        </button>
      ) : null}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />

      <TerminalOverlay
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            className="toast"
            role="status"
            aria-live="polite"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, y: 4, transition: { duration: 0.12 } }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
