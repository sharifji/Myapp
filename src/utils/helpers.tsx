// File: src/utils/helpers.tsx

// Utility Helper Functions

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 10);
};

export const truncateText = (text: string, length = 40): string => {
  if (text.length <= length) return text;

  return text.substring(0, length) + "...";
};

export const isEmpty = (value: any): boolean => {
  return (
    value === null ||
    value === undefined ||
    value === "" ||
    (Array.isArray(value) && value.length === 0)
  );
};

// Fixed delay function with proper Promise<void> type
export const delay = (ms: number): Promise<void> =>
  new Promise<void>((resolve) => setTimeout(() => resolve(), ms));