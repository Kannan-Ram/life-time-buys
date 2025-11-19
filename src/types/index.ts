export type CalculationMode = 'life' | 'work';

export type PriceInputMethod = 'manual' | 'url' | 'photo';

export interface SalaryConfig {
  netSalary: number;
  selectedMonth: Date;
  calculationMode: CalculationMode;
  workHoursPerDay: number;
}

export interface ProductInput {
  method: PriceInputMethod;
  price: number;
  title?: string;
  imageUri?: string;
  url?: string;
}

export interface CalculationResult {
  hoursNeeded: number;
  hoursMinutes: string;
  daysOfLife: number;
  workdays?: number;
  percentOfSalary: number;
  hourlyRate: number;
  totalHours: number;
}

export interface HistoryItem {
  id: string;
  productTitle: string;
  price: number;
  imageUri?: string;
  hoursNeeded: number;
  workHoursNeeded?: number;
  calculationMode: CalculationMode;
  timestamp: number;
  salary: number;
  month: string;
}

export interface AppState {
  salaryConfig: SalaryConfig;
  currentProduct?: ProductInput;
  calculationResult?: CalculationResult;
  history: HistoryItem[];
}
