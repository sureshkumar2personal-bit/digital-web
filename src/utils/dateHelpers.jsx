export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const isFestivalDay = (date, festivals) => {
  const dateStr = formatDate(date);
  return festivals.some(f => formatDate(f.date) === dateStr);
};

export const getDaysUntil = (targetDate) => {
  const now = new Date();
  const target = new Date(targetDate);
  const diffTime = target - now;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const getPanchangam = async () => {
  try {
    const response = await fetch('https://api.drikpanchang.com/v1/panchang');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch panchangam:', error);
    return null;
  }
};