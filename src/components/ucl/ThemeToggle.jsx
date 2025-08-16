import { useId, useState, useEffect } from "react";
import { MoonIcon, SunIcon } from "lucide-react";

export default function ThemeToggle() {
  const id = useId();
  const [checked, setChecked] = useState(false);
  const [mounted, setMounted] = useState(false);

  const applyTheme = (isLight) => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    console.log("Stored theme:", stored);

    if (stored === "light") {
      setChecked(true);
    } else if (stored === "dark") {
      setChecked(false);
    } else {
      const prefersLight = window.matchMedia(
        "(prefers-color-scheme: light)"
      ).matches;
      console.log("No stored theme. prefersLight:", prefersLight);
      setChecked(prefersLight);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) applyTheme(checked);
  }, [checked, mounted]);

  if (!mounted) return null; // Hindari render saat SSR atau sebelum siap

  return (
    <div
      className="group inline-flex items-center gap-2"
      data-state={checked ? "checked" : "unchecked"}
    >
      {checked ? (
        <span
          id={`${id}-off`}
          className="group-data-[state=checked]:text-muted-foreground/70 flex-1 cursor-pointer text-right text-sm font-medium"
          aria-controls={id}
          onClick={() => setChecked(false)}
        >
          <MoonIcon size={18} aria-hidden="true" />
        </span>
      ) : (
        <span
          id={`${id}-on`}
          className="text-primary flex-1 cursor-pointer text-left text-sm font-medium"
          aria-controls={id}
          onClick={() => setChecked(true)}
        >
          <SunIcon size={18} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}
