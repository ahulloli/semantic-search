import React, { useState, useEffect } from 'react';
import { getSearchHistory, clearHistory, SearchHistoryItem } from '../services/storageService';

interface HistoryProps {
  onClose: () => void;
}

const History: React.FC<HistoryProps> = ({ onClose }) => {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    const historyItems = await getSearchHistory();
    setHistory(historyItems);
    setLoading(false);
  };

  const handleClearHistory = async () => {
    await clearHistory();
    setHistory([]);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h2>Search History</h2>
        <button onClick={onClose} className="close-button">×</button>
      </div>
      
      <div className="history-actions">
        <button 
          onClick={handleClearHistory} 
          className="clear-history-button"
          disabled={history.length === 0}
        >
          Clear History
        </button>
      </div>
      
      <div className="history-content">
        {loading ? (
          <div className="loading">Loading history...</div>
        ) : history.length === 0 ? (
          <div className="empty-history">No search history yet</div>
        ) : (
          <div className="history-items">
            {history.map((item, index) => (
              <div key={index} className="history-item">
                <div className="history-item-header">
                  <span className="history-timestamp">{formatDate(item.timestamp)}</span>
                  <span className="history-url">{new URL(item.url).hostname}</span>
                </div>
                <div className="history-question">
                  <strong>Q:</strong> {item.question}
                </div>
                <div className="history-answer">
                  <strong>A:</strong> {item.answer.length > 150 ? `${item.answer.substring(0, 150)}...` : item.answer}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
