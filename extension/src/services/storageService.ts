/**
 * Service for handling Chrome storage operations
 * Provides methods for storing and retrieving search history and user preferences
 */

export interface SearchHistoryItem {
  question: string;
  answer: string;
  url: string;
  timestamp: number;
}

export interface UserPreferences {
  maxHistoryItems: number;
  theme: 'light' | 'dark' | 'system';
  apiKey?: string;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  maxHistoryItems: 10,
  theme: 'system'
};

/**
 * Save search result to history
 */
export const saveToHistory = async (item: Omit<SearchHistoryItem, 'timestamp'>): Promise<void> => {
  try {
    // Get current history
    const { history = [] } = await chrome.storage.local.get('history');
    
    const newItem: SearchHistoryItem = {
      ...item,
      timestamp: Date.now()
    };
    
    // Get preferences to know max history items to store
    const { preferences = DEFAULT_PREFERENCES } = await chrome.storage.local.get('preferences');
    
    // Add new item to the beginning and limit the size
    const newHistory = [newItem, ...history].slice(0, preferences.maxHistoryItems);
    
    // Save updated history
    await chrome.storage.local.set({ history: newHistory });
  } catch (error) {
    console.error('Error saving to history:', error);
  }
};

/**
 * Get search history
 */
export const getSearchHistory = async (): Promise<SearchHistoryItem[]> => {
  try {
    const { history = [] } = await chrome.storage.local.get('history');
    return history;
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
};

/**
 * Clear search history
 */
export const clearHistory = async (): Promise<void> => {
  try {
    await chrome.storage.local.set({ history: [] });
  } catch (error) {
    console.error('Error clearing history:', error);
  }
};

/**
 * Save user preferences
 */
export const savePreferences = async (preferences: Partial<UserPreferences>): Promise<void> => {
  try {
    const { preferences: currentPrefs = DEFAULT_PREFERENCES } = await chrome.storage.local.get('preferences');
    
    // Merge with current preferences
    const updatedPreferences = {
      ...currentPrefs,
      ...preferences
    };
    
    await chrome.storage.local.set({ preferences: updatedPreferences });
  } catch (error) {
    console.error('Error saving preferences:', error);
  }
};

/**
 * Get user preferences
 */
export const getPreferences = async (): Promise<UserPreferences> => {
  try {
    const { preferences = DEFAULT_PREFERENCES } = await chrome.storage.local.get('preferences');
    return preferences;
  } catch (error) {
    console.error('Error getting preferences:', error);
    return DEFAULT_PREFERENCES;
  }
};
