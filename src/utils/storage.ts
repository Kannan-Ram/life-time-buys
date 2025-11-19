import AsyncStorage from '@react-native-async-storage/async-storage';
import { HistoryItem, SalaryConfig } from '../types';

const STORAGE_KEYS = {
  HISTORY: '@lifetime_buys_history',
  SALARY_CONFIG: '@lifetime_buys_salary_config',
};

/**
 * Save history items
 */
export const saveHistory = async (history: HistoryItem[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(history);
    await AsyncStorage.setItem(STORAGE_KEYS.HISTORY, jsonValue);
  } catch (error) {
    console.error('Error saving history:', error);
    throw error;
  }
};

/**
 * Load history items
 */
export const loadHistory = async (): Promise<HistoryItem[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.HISTORY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading history:', error);
    return [];
  }
};

/**
 * Add item to history
 */
export const addHistoryItem = async (item: HistoryItem): Promise<void> => {
  try {
    const history = await loadHistory();
    const newHistory = [item, ...history];
    await saveHistory(newHistory);
  } catch (error) {
    console.error('Error adding history item:', error);
    throw error;
  }
};

/**
 * Delete history item
 */
export const deleteHistoryItem = async (itemId: string): Promise<void> => {
  try {
    const history = await loadHistory();
    const newHistory = history.filter((item) => item.id !== itemId);
    await saveHistory(newHistory);
  } catch (error) {
    console.error('Error deleting history item:', error);
    throw error;
  }
};

/**
 * Clear all history
 */
export const clearHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (error) {
    console.error('Error clearing history:', error);
    throw error;
  }
};

/**
 * Save salary configuration
 */
export const saveSalaryConfig = async (config: SalaryConfig): Promise<void> => {
  try {
    const jsonValue = JSON.stringify({
      ...config,
      selectedMonth: config.selectedMonth.toISOString(),
    });
    await AsyncStorage.setItem(STORAGE_KEYS.SALARY_CONFIG, jsonValue);
  } catch (error) {
    console.error('Error saving salary config:', error);
    throw error;
  }
};

/**
 * Load salary configuration
 */
export const loadSalaryConfig = async (): Promise<SalaryConfig | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.SALARY_CONFIG);
    if (jsonValue != null) {
      const parsed = JSON.parse(jsonValue);
      return {
        ...parsed,
        selectedMonth: new Date(parsed.selectedMonth),
      };
    }
    return null;
  } catch (error) {
    console.error('Error loading salary config:', error);
    return null;
  }
};
