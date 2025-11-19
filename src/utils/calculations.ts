import { CalculationMode, CalculationResult } from '../types';

/**
 * Get the number of days in a given month
 */
export const getDaysInMonth = (date: Date): number => {
  const year = date.getFullYear();
  const month = date.getMonth();
  return new Date(year, month + 1, 0).getDate();
};

/**
 * Get month name and year from date
 */
export const getMonthYearString = (date: Date): string => {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

/**
 * Get previous month date
 */
export const getPreviousMonth = (): Date => {
  const now = new Date();
  const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  return prevMonth;
};

/**
 * Convert decimal hours to hours:minutes format
 */
export const hoursToHoursMinutes = (decimalHours: number): string => {
  const hours = Math.floor(decimalHours);
  const minutes = Math.round((decimalHours - hours) * 60);
  return `${hours}h ${minutes}m`;
};

/**
 * Calculate how much of life a purchase costs
 */
export const calculateLifeCost = (
  netSalary: number,
  productPrice: number,
  selectedMonth: Date,
  calculationMode: CalculationMode = 'life',
  workHoursPerDay: number = 8
): CalculationResult => {
  const daysInMonth = getDaysInMonth(selectedMonth);

  // Calculate total hours based on mode
  const totalHours =
    calculationMode === 'life'
      ? daysInMonth * 24
      : daysInMonth * workHoursPerDay;

  // Calculate hourly rate
  const hourlyRate = netSalary / totalHours;

  // Calculate hours needed to earn the product price
  const hoursNeeded = productPrice / hourlyRate;

  // Convert to hours:minutes format
  const hoursMinutes = hoursToHoursMinutes(hoursNeeded);

  // Calculate days (always using 24h for life days)
  const daysOfLife = hoursNeeded / 24;

  // Calculate workdays if in work mode
  const workdays =
    calculationMode === 'work' ? hoursNeeded / workHoursPerDay : undefined;

  // Calculate percentage of salary
  const percentOfSalary = (productPrice / netSalary) * 100;

  return {
    hoursNeeded: parseFloat(hoursNeeded.toFixed(1)),
    hoursMinutes,
    daysOfLife: parseFloat(daysOfLife.toFixed(2)),
    workdays: workdays ? parseFloat(workdays.toFixed(2)) : undefined,
    percentOfSalary: parseFloat(percentOfSalary.toFixed(1)),
    hourlyRate: parseFloat(hourlyRate.toFixed(2)),
    totalHours,
  };
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number, currency: string = '$'): string => {
  return `${currency}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Format large numbers with abbreviations
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toFixed(0);
};
