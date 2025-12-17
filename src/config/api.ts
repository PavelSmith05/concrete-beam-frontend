// API configuration for Tauri app
// Use IP address for local network access (not localhost)

// Check if running in Tauri - multiple detection methods
function detectTauri(): boolean {
  if (typeof window === "undefined") return false;
  return (
    "__TAURI__" in window ||
    "__TAURI_INTERNALS__" in window ||
    window.location.protocol === "tauri:" ||
    window.location.protocol === "file:" ||
    (window.location.protocol === "https:" && window.location.hostname === "tauri.localhost")
  );
}

// Your local IP address - change this to your computer's IP
const LOCAL_IP = "192.168.3.75";

// Detect at runtime
const isTauri = detectTauri();

// Для GitHub Pages нужен внешний бекенд. Задаём через VITE_API_BASE_URL или IP.
const isPages =
  typeof window !== "undefined" && window.location.hostname.endsWith("github.io");
const pagesApiBase = isPages
  ? (import.meta.env.VITE_API_BASE_URL || `http://${LOCAL_IP}:8000`)
  : "";

export const API_BASE_URL = isTauri
  ? `http://${LOCAL_IP}:8000`
  : pagesApiBase; // локально пустая строка => Vite proxy, на Pages — внешний URL

export const MINIO_BASE_URL = isTauri
  ? `http://${LOCAL_IP}:9000/beam-images/`
  : pagesApiBase
    ? `${pagesApiBase.replace(/\/+$/, "")}/beam-images/`
    : "http://localhost:9000/beam-images/";

console.log("[api.ts] isTauri:", isTauri, "API_BASE_URL:", API_BASE_URL);
