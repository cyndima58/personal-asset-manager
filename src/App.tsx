import { useState } from 'react';
import { LayoutDashboard, List, History, PlusCircle } from 'lucide-react';
import { useAssets } from './hooks/useAssets';
import Dashboard from './components/Dashboard';
import AssetList from './components/AssetList';
import AssetForm from './components/AssetForm';
import HistoryPage from './components/HistoryPage';
import type { Asset } from './types';
import './App.css';

type Tab = 'dashboard' | 'list' | 'history';

export default function App() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [showForm, setShowForm] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

  const { assets, history, totalTWD, addAsset, updateAsset, deleteAsset, saveSnapshot, getCategoryTotal, toTWD } = useAssets();

  const handleEdit = (asset: Asset) => {
    setEditingAsset(asset);
    setShowForm(true);
  };

  const handleSave = (data: Omit<Asset, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingAsset) {
      updateAsset(editingAsset.id, data);
    } else {
      addAsset(data);
    }
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingAsset(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <span className="logo">💰 資產管理</span>
        </div>
      </header>

      <main className="app-main">
        {tab === 'dashboard' && (
          <Dashboard
            assets={assets}
            history={history}
            totalTWD={totalTWD}
            getCategoryTotal={getCategoryTotal}
            onAddClick={() => setShowForm(true)}
            onSnapshot={saveSnapshot}
          />
        )}
        {tab === 'list' && (
          <AssetList assets={assets} toTWD={toTWD} onEdit={handleEdit} onDelete={deleteAsset} />
        )}
        {tab === 'history' && <HistoryPage history={history} />}
      </main>

      <nav className="app-nav">
        <button className={`nav-btn ${tab === 'dashboard' ? 'active' : ''}`} onClick={() => setTab('dashboard')}>
          <LayoutDashboard size={22} />
          <span>總覽</span>
        </button>
        <button className="nav-btn fab" onClick={() => setShowForm(true)}>
          <PlusCircle size={28} />
        </button>
        <button className={`nav-btn ${tab === 'list' ? 'active' : ''}`} onClick={() => setTab('list')}>
          <List size={22} />
          <span>清單</span>
        </button>
        <button className={`nav-btn ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>
          <History size={22} />
          <span>歷史</span>
        </button>
      </nav>

      {showForm && (
        <AssetForm asset={editingAsset} onSave={handleSave} onClose={handleClose} />
      )}
    </div>
  );
}
