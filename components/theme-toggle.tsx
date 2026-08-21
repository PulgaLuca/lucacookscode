"use client";
import { Moon, Sun } from "lucide-react";
export function ThemeToggle() {
  function toggle() { const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = next; localStorage.setItem("theme", next); }
  return <button className="icon-button theme-toggle" onClick={toggle} aria-label="Cambia tema"><Moon className="theme-icon moon" size={18} /><Sun className="theme-icon sun" size={18} /></button>;
}
