import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const NavigationContext = createContext({
  active: "home",
  busy: false,
  setActive: (_id: string) => {},
});
export function useLiquidNavigation() {
  return useContext(NavigationContext);
}

export function LiquidNavigation({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    let lastHash = window.location.hash;
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const targetFromHash = () => window.location.hash.slice(1) || "home";
    const navigate = (id: string, push: boolean) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (push && window.location.hash !== `#${id}`) {
        window.history.pushState(null, "", `#${id}`);
      }
      lastHash = window.location.hash;
      const offset = window.innerWidth <= 700 ? 105 : 120;
      const top =
        id === "home" || id === "main"
          ? 0
          : target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
      setActive(id === "main" ? "home" : id);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    const click = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (
        !(anchor instanceof HTMLAnchorElement) ||
        anchor.hasAttribute("download") ||
        anchor.target === "_blank"
      )
        return;
      const id = anchor.hash.slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      navigate(id, true);
    };
    const historyNavigation = () => {
      if (lastHash === window.location.hash) return;
      navigate(targetFromHash(), false);
    };
    document.addEventListener("click", click);
    window.addEventListener("popstate", historyNavigation);
    window.addEventListener("hashchange", historyNavigation);
    setActive(targetFromHash());
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("popstate", historyNavigation);
      window.removeEventListener("hashchange", historyNavigation);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return (
    <NavigationContext.Provider value={{ active, setActive, busy: false }}>
      <div className="liquid-site" data-testid="liquid-site" data-transition="idle">
        {children}
      </div>
    </NavigationContext.Provider>
  );
}
