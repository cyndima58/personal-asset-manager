import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, Wallet, PlusCircle, Camera } from 'lucide-react';
import type { Asset, AssetCategory, HistoryEntry } from '../types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../types';
import { formatTWD } from '../utils/format';

interface Props {
  assets: Asset[];
  history: HistoryEntry[];
  totalTWD: number;
  getCategoryTotal: (cat: AssetCategory) => number;
  onAddClick: () => void;
  onSnapshot: () => void;
}

const CATEGORIES = Object.keys(CATEGORY_LABELS) as AssetCategory[];

export default function Dashboard({ assets, history, totalTWD, getCategoryTotal, onAddClick, onSnapshot }: Props) {
  const pieData = CATEGORIES
    .map((cat) => ({ name: CATEGORY_LABELS[cat], value: getCategoryTotal(cat), color: CATEGORY_COLORS[cat], key: cat }))
    .filter((d) => d.value > 0);

  const lineData = history.map((h) => ({
    date: h.date.slice(5),
    total: Math.round(h.totalTWD / 10000),
  }));

  return (
    <div className="dashboard">
      {/* Summary Card */}
      <div className="card total-card">
        <div className="total-header">
          <Wallet size={28} />
          <span>總資產淨值</span>
        </div>
        <div className="total-amount">{formatTWD(totalTWD)}</div>
        <div className="total-count">{assets.length} 項資產</div>
        <div className="total-actions">
          <button className="btn btn-primary" onClick={onAddClick}>
            <PlusCircle size={16} /> 新增資產
          </button>
          <button className="btn btn-secondary" onClick={onSnapshot}>
            <Camera size={16} /> 記錄快照
          </button>
        </div>
      </div>

      {/* Pie Chart */}
      {pieData.length > 0 && (
        <div className="card">
          <h3><TrendingUp size={18} /> 資產分佈</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                {pieData.map((entry) => (
                  <Cell key={entry.key} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatTWD(Number(v))} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Category Breakdown */}
      <div className="card">
        <h3>各類別資產</h3>
        <div className="category-list">
          {CATEGORIES.map((cat) => {
            const val = getCategoryTotal(cat);
            if (val === 0) return null;
            const pct = totalTWD > 0 ? (val / totalTWD) * 100 : 0;
            return (
              <div key={cat} className="category-row">
                <span className="cat-dot" style={{ background: CATEGORY_COLORS[cat] }} />
                <span className="cat-label">{CATEGORY_LABELS[cat]}</span>
                <div className="cat-bar-wrap">
                  <div className="cat-bar" style={{ width: `${pct}%`, background: CATEGORY_COLORS[cat] }} />
                </div>
                <span className="cat-amount">{formatTWD(val)}</span>
              </div>
            );
          })}
          {assets.length === 0 && <p className="empty-hint">尚未新增任何資產</p>}
        </div>
      </div>

      {/* History Chart */}
      {lineData.length > 1 && (
        <div className="card">
          <h3>資產趨勢（萬元）</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip formatter={(v) => `${v} 萬`} />
              <Line type="monotone" dataKey="total" stroke="#60a5fa" strokeWidth={2} dot={{ fill: '#60a5fa' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
