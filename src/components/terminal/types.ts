export interface PriceData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: string;
  source: string;
  gramPrices?: {
    "24k": number;
    "22k": number;
    "18k": number;
  };
}

export interface TerminalContextProps {
  currentSymbol: string;
  prices: Record<string, PriceData>;
  setCurrentSymbol: (s: string) => void;
  activePanel: number;
  setActivePanel: (p: number) => void;
  isOnline: boolean;
  currentTime: string;
  latency: number;
}

// THEME CONSTANTS (Matched to Landing Page)
export const THEME = {
  bg: "#000000",
  surface: "#050505",
  border: "rgba(255, 255, 255, 0.05)",
  borderStrong: "rgba(255, 255, 255, 0.1)",
  textPrimary: "#ffffff",
  textSecondary: "#9ca3af", // gray-400
  textMuted: "#4b5563",      // gray-600
  accent: "#ffffff",
  up: "#00ff00",
  down: "#ff0000",
};
