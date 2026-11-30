import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const getHashId = (hash) => {
  const rawId = hash.slice(1);

  try {
    return decodeURIComponent(rawId);
  } catch {
    return rawId;
  }
};

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return;

    if (hash) {
      const id = getHashId(hash);
      // Re-scroll a few times so the target stays in view as images/layout
      // settle (e.g. when landing on a fresh page where images above shift it).
      const scrollToEl = () =>
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      const timers = [50, 300, 700, 1200].map((ms) =>
        window.setTimeout(scrollToEl, ms)
      );
      const onLoad = () => scrollToEl();
      window.addEventListener("load", onLoad, { once: true });

      return () => {
        timers.forEach((t) => window.clearTimeout(t));
        window.removeEventListener("load", onLoad);
      };
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, navigationType]);

  return null;
}