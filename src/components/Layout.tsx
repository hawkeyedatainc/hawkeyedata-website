import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { routes } from "@/routes";
import { track } from "@/lib/integrations";

let lenis: Lenis | null = null;

export function Layout() {
  const { pathname, hash } = useLocation();
  // After the first page, each new page is uncovered by a wipe (see .page-wipe in index.css).
  const landedOn = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== landedOn.current) navigated.current = true;

  // Smooth, weighted scrolling on pointer devices; native scrolling for touch and reduced motion.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
    lenis = new Lenis({ lerp: 0.11 });
    let frame = requestAnimationFrame(function raf(t) {
      lenis?.raf(t);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Buttons lean a few pixels toward the mouse (see .btn in index.css).
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let held: HTMLElement | null = null;
    const release = () => {
      held?.style.removeProperty("--mx");
      held?.style.removeProperty("--my");
      held = null;
    };
    const onMove = (e: PointerEvent) => {
      const btn = (e.target as Element).closest?.<HTMLElement>(".btn") ?? null;
      if (btn !== held) release();
      if (!btn) return;
      held = btn;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--mx", `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px`);
      btn.style.setProperty("--my", `${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      release();
    };
  }, []);

  // Which pages send people to Udemy: one event per course click, tagged with the page it came from.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="udemy.com"]');
      if (a) track("Udemy click", { course: a.dataset.course ?? a.pathname, page: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  // New page: title, scroll position, and scroll reveals.
  useEffect(() => {
    const route = routes.find((r) => r.path === pathname.replace(/\/$/, "") || r.path === pathname) ?? routes.at(-1)!;
    document.title = route.title;

    const target = hash ? document.querySelector(hash) : null;
    if (target && lenis) lenis.scrollTo(target as HTMLElement, { offset: -80 });
    else if (target) target.scrollIntoView();
    else if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, hash]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-gold px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
      {navigated.current && <div key={pathname} className="page-wipe" aria-hidden />}
    </>
  );
}
