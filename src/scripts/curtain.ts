/**
 * Page curtain: a night panel with a curved edge. It lifts when a page opens and falls before
 * an internal link leaves. Skipped with reduced motion, modifier keys, new tabs and hash links.
 */
import { gsap, reduce } from "srabon-ui/js/motion.js";

// every shape has the same commands, so GSAP can tween the numbers
const FLAT = "M0 0 H100 V100 Q50 100 0 100 Z";
const up = { mid: "M0 0 H100 V45 Q50 90 0 45 Z", end: "M0 0 H100 V0 Q50 0 0 0 Z" };
const down = { start: "M0 100 H100 V100 Q50 100 0 100 Z", mid: "M0 100 H100 V55 Q50 10 0 55 Z", end: "M0 100 H100 V0 Q50 0 0 0 Z" };

export function initCurtain() {
  const path = document.querySelector<SVGPathElement>("[data-curtain] path");
  if (!path) return;
  const holder = path.closest<HTMLElement>("[data-curtain]")!;
  const fromLink = sessionStorage.getItem("srabon:curtain") === "1";
  sessionStorage.removeItem("srabon:curtain");
  if (reduce || !fromLink) { holder.style.display = "none"; }
  else {
    path.setAttribute("d", FLAT);
    gsap.timeline({ delay: 0.05, onComplete: () => { holder.style.display = "none"; } })
      .to(path, { attr: { d: up.mid }, duration: 0.45, ease: "power2.in" })
      .to(path, { attr: { d: up.end }, duration: 0.45, ease: "power2.out" });
  }

  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a || reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (a.target === "_blank" || a.hasAttribute("download") || url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (url.protocol !== "http:" && url.protocol !== "https:") return;
    e.preventDefault();
    sessionStorage.setItem("srabon:curtain", "1");
    holder.style.display = "block";
    path.setAttribute("d", down.start);
    gsap.timeline({ onComplete: () => { location.href = url.href; } })
      .to(path, { attr: { d: down.mid }, duration: 0.35, ease: "power2.in" })
      .to(path, { attr: { d: down.end }, duration: 0.35, ease: "power2.out" });
  });
  // back/forward cache: never come back to a closed curtain
  addEventListener("pageshow", (e) => { if ((e as PageTransitionEvent).persisted) holder.style.display = "none"; });
}
