
export function formatPersianDateTime(dateString: string): { date: string; time: string } {
  const date = new Date(dateString);

  const persianDate = new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Tehran',
  }).format(date);

  const persianTime = new Intl.DateTimeFormat('fa-IR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Tehran',
  }).format(date);

  return {
    date: persianDate,
    time: persianTime,
  };
}

export function getTodayDateRange(): { fromDate: string; toDate: string } {
  const today = new Date();
  const fromDate = new Date(today);
  fromDate.setHours(0, 0, 0, 0);
  const toDate = new Date(today);
  toDate.setHours(23, 59, 59, 999);
  return {
    fromDate: fromDate.toISOString(),
    toDate: toDate.toISOString(),
  };
}
