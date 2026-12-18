export type ThemeMode = 'light' | 'dark' | 'system';

export interface Theme {
  isDark: boolean;
  colors: {
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    primary: string;
    border: string;
    star: string;
    positive: string;
    negative: string;
    neutral: string;
    danger: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
  };
  fontSize: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}

const sharedTokens = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
  },
  fontSize: {
    sm: 13,
    md: 16,
    lg: 18,
    xl: 24,
  },
};

export const lightTheme: Theme = {
  isDark: false,
  ...sharedTokens,
  colors: {
    background: '#f5f5f5',
    card: '#ffffff',
    text: '#111827',
    textSecondary: '#6b7280',
    primary: '#2563eb',
    border: '#e5e7eb',
    star: '#eab308',
    positive: '#16a34a',
    negative: '#dc2626',
    neutral: '#6b7280',
    danger: '#dc2626',
  },
};

export const darkTheme: Theme = {
  isDark: true,
  ...sharedTokens,
  colors: {
    background: '#0f172a',
    card: '#1e293b',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    primary: '#60a5fa',
    border: '#334155',
    star: '#facc15',
    positive: '#4ade80',
    negative: '#f87171',
    neutral: '#94a3b8',
    danger: '#ef4444',
  },
};