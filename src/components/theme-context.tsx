"use client";

import { ConfigProvider, theme as antTheme } from "antd";
import type React from "react";
import { createContext, useContext, useEffect } from "react";

// Theme mode
export type ThemeMode = "light";

export interface ThemeTokens {
  colorPrimary: string;
  colorSuccess: string;
  colorWarning: string;
  colorError: string;
  colorInfo: string;
  colorTextBase: string;
  colorTextSecondary: string;
  colorBgContainer: string;
  colorBgLayout: string;
  colorBorder: string;
  fontSizeBase: number;
  fontFamily: string;
  borderRadius: number;
}

interface ThemeContextType {
  tokens: ThemeTokens;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Minimal tokens (Arco-like)
const themeTokens: ThemeTokens = {
  colorPrimary: "#165DFF",
  colorSuccess: "#00B42A",
  colorWarning: "#FF7D00",
  colorError: "#F53F3F",
  colorInfo: "#165DFF",
  colorTextBase: "#1D2129",
  colorTextSecondary: "#4E5969",
  colorBgContainer: "#FFFFFF",
  colorBgLayout: "#F7F8FA",
  colorBorder: "#E5E6EB",
  fontSizeBase: 14,
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  borderRadius: 3,
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const tokens = themeTokens;

  // expose tokens to CSS variables (তুমি চাইলে এগুলো CSS এও ব্যবহার করতে পারো)
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(tokens).forEach(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      root.style.setProperty(`--${cssKey}`, value.toString());
    });
  }, [tokens]);

  // Ant Design theme config (শুধু যেগুলো css দিয়ে cleanly override করা যায় না)
  const antDesignTheme = {
    algorithm: antTheme.defaultAlgorithm,
    token: {
      colorPrimary: tokens.colorPrimary,
      colorSuccess: tokens.colorSuccess,
      colorWarning: tokens.colorWarning,
      colorError: tokens.colorError,
      colorInfo: tokens.colorInfo,
      colorText: tokens.colorTextBase,
      colorTextSecondary: tokens.colorTextSecondary,
      colorBgContainer: tokens.colorBgContainer,
      colorBgLayout: tokens.colorBgLayout,
      colorBorder: tokens.colorBorder,
      borderRadius: tokens.borderRadius,
      fontFamily: tokens.fontFamily,
      fontSize: tokens.fontSizeBase,
    },
    components: {
      Button: {
        borderRadius: tokens.borderRadius,
        colorPrimary: tokens.colorPrimary,
        colorTextLightSolid: "#fff",
      },
      Checkbox: { colorPrimary: tokens.colorPrimary },
      Radio: { colorPrimary: tokens.colorPrimary },
      Switch: { colorPrimary: tokens.colorPrimary },
      Slider: { colorPrimary: tokens.colorPrimary },
      Tabs: {
        colorPrimary: tokens.colorPrimary,
        inkBarColor: tokens.colorPrimary,
      },
    },
  };

  return (
    <ThemeContext.Provider value={{ tokens }}>
      <ConfigProvider theme={antDesignTheme}>{children}</ConfigProvider>
    </ThemeContext.Provider>
  );
}

// Hook
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
