const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>(".theme-toggle");
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function setTheme(theme: "light" | "dark", persist = false): void {
  root.dataset.theme = theme;
  toggle?.setAttribute("aria-pressed", String(theme === "dark"));
  themeColor?.setAttribute("content", theme === "dark" ? "#191d24" : "#f3f0e8");
  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Theme selection still works for the current page when storage is unavailable.
    }
  }
}

let savedTheme: string | null = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch {
  savedTheme = null;
}

const initialTheme =
  savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

setTheme(initialTheme);
toggle?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});
