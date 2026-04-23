// src/utils/formatDate.ts

// Format only time (HH:mm)
export const formatTime = (date: string | number | Date) => {
  const d = new Date(date);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

// Unified formatDate helper
export const formatDate = (
  date: string | number | Date,
  formatType: 'date' | 'time' | 'datetime' = 'date'
) => {
  const d = new Date(date);

  switch (formatType) {
    case 'time':
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    case 'datetime':
      return d.toLocaleString(); // full date + time
    case 'date':
    default:
      return d.toLocaleDateString(); // simple date
  }
};

// Chat-specific formatting
export const formatChatDate = (date: string | number | Date) => {
  const d = new Date(date);
  const today = new Date();

  if (d.toDateString() === today.toDateString()) {
    return "Today";
  }

  return d.toLocaleDateString();
};