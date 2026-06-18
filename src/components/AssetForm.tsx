import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Asset, AssetCategory } from '../types';
import { CATEGORY_LABELS, CURRENCIES } from '../types';

interface Props {
  asset?: Asset | null;
  onSave: (data: Omit<Asset, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

const BLANK = { name: '', category: 'cash' as AssetCategory, amount: '', currency: 'TWD', note: '' };

export default function AssetForm({ asset, onSave, onClose }: Props) {
  const [form, setForm] = useState(BLANK);

  useEffect(() => {
    if (asset) {
      setForm({ name: asset.name, category: asset.category, amount: String(asset.amount), currency: asset.currency, note: asset.note ?? '' });
    } else {
      setForm(BLANK);
    }
  }, [asset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!form.name.trim() || isNaN(amount) || amount < 0) return;
    onSave({ name: form.name.trim(), category: form.category, amount, currency: form.currency, note: form.note.trim() || undefined });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{asset ? '編輯資產' : '新增資產'}</h2>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <label>
            名稱
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="例：台積電股票" />
          </label>
          <label>
            類別
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as AssetCategory })}>
              {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </label>
          <div className="form-row">
            <label style={{ flex: 2 }}>
              金額
              <input required type="number" min="0" step="any" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" />
            </label>
            <label style={{ flex: 1 }}>
              幣別
              <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
                {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
          </div>
          <label>
            備注（選填）
            <input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="備注說明" />
          </label>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>取消</button>
            <button type="submit" className="btn btn-primary">儲存</button>
          </div>
        </form>
      </div>
    </div>
  );
}
