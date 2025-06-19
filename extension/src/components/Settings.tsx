import React, { useState, useEffect } from 'react';
import { getPreferences, savePreferences, UserPreferences } from '../services/storageService';

interface SettingsProps {
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onClose }) => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    maxHistoryItems: 10,
    theme: 'system'
  });
  
  const [apiKey, setApiKey] = useState<string>('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load preferences when component mounts
    const loadPreferences = async () => {
      const prefs = await getPreferences();
      setPreferences(prefs);
      setApiKey(prefs.apiKey || '');
    };
    
    loadPreferences();
  }, []);

  const handleSave = async () => {
    // Save preferences to Chrome storage
    await savePreferences({
      ...preferences,
      apiKey: apiKey.trim() || undefined // Only save if not empty
    });
    
    setSaved(true);
    
    // Reset the saved state after a delay
    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h2>Settings</h2>
        <button onClick={onClose} className="close-button">×</button>
      </div>
      
      <div className="settings-content">
        <div className="setting-group">
          <label htmlFor="max-history">Max History Items</label>
          <input
            id="max-history"
            type="number"
            min="1"
            max="50"
            value={preferences.maxHistoryItems}
            onChange={(e) => setPreferences({
              ...preferences,
              maxHistoryItems: parseInt(e.target.value) || 10
            })}
          />
        </div>
        
        <div className="setting-group">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            value={preferences.theme}
            onChange={(e) => setPreferences({
              ...preferences,
              theme: e.target.value as 'light' | 'dark' | 'system'
            })}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Default</option>
          </select>
        </div>
        
        <div className="setting-group">
          <label htmlFor="api-key">OpenAI API Key (Optional)</label>
          <input
            id="api-key"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
          />
          <small className="api-key-note">
            If provided, your own API key will be used instead of the extension's shared backend.
          </small>
        </div>
        
        <div className="settings-actions">
          <button onClick={handleSave} className="save-button">
            Save Settings
          </button>
          {saved && <span className="saved-message">Settings saved!</span>}
        </div>
      </div>
    </div>
  );
};

export default Settings;
