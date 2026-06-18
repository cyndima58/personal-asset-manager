import { useState } from 'react';
import { Pencil, Trash2, Search } from 'lucide-react';
import type { Asset, AssetCategory } from '../types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../types';
import { formatNumber, formatTWD } from '../utils/format';

interface Props {
  assets: Asset[];
  toTWD: (amount: number, currency: string) => number;
  onEdit: (asset: Asset) => void;
  onDelete: (id: string) => void;
}

export default function AssetList({ assets, toTWD, onEdit, onDelete }: Props) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<AssetCategory | 'all'>('all');

  const filtered = assets.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'all' || a.category === filterCat;
    return matchSearch && matchCat;
  });

  const sorted = [...filtered].sort((a, b) => toTWD(b.amount, b.currency) - toTWD(a.amount, a.currency));

  return (
    <div className="asset-list-page">
      <div className="list-filters">
        <div className="search-wrap">
          <Search size={16} />
          <input placeholder="搜尋資產名稱…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value as AssetCategory | 'all')}>
          <option value="all">全部類別</option>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <p>沒有符合條件的資產</p>
        </div>
      ) : (
        <div className="asset-cards">
          {sorted.map((a) => (
            <div key={a.id} className="asset-card">
              <div className="asset-card-left">
                <span className="cat-badge" style={{ background: CATEGORY_COLORS[a.category] + '33', color: CATEGORY_COLORS[a.category] }}>
                  {CATEGORY_LABELS[a.category]}
                </span>
                <div className="asset-name">{a.name}</div>
                {a.note && <div className="asset-note">{a.note}</div>}
              </div>
              <div className="asset-card-right">
                <div className="asset-amount-orig">{formatNumber(a.amount)} {a.currency}</div>
                {a.currency !== 'TWD' && (
                  <div className="asset-amount-twd">≈ {formatTWD(toTWD(a.amount, a.currency))}</div>
                )}
                <div className="asset-actions">
                  <button className="icon-btn" onClick={() => onEdit(a)}><Pencil size={15} /></button>
                  <button className="icon-btn danger" onClick={() => onDelete(a.id)}><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
