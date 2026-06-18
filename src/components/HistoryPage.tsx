import type { HistoryEntry } from '../types';
import { CATEGORY_COLORS } from '../types';
import { formatTWD } from '../utils/format';

interface Props {
  history: HistoryEntry[];
}

export default function HistoryPage({ history }: Props) {
  const sorted = [...history].sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) {
    return (
      <div className="empty-state">
        <p>尚無歷史快照記錄</p>
        <p style={{ fontSize: '0.85rem', color: '#64748b' }}>在首頁點「記錄快照」即可保存當日資產狀況</p>
      </div>
    );
  }

  return (
    <div className="history-page">
      {sorted.map((entry) => (
        <div key={entry.id} className="card history-card">
          <div className="history-header">
            <span className="history-date">{entry.date}</span>
            <span className="history-total">{formatTWD(entry.totalTWD)}</span>
          </div>
          <div className="history-items">
            {entry.snapshot.map((a) => (
              <div key={a.id} className="history-item">
                <span className="cat-dot" style={{ background: CATEGORY_COLORS[a.category] }} />
                <span>{a.name}</span>
                <span className="history-item-amt">{a.amount} {a.currency}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
