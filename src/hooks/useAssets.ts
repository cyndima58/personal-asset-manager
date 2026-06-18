import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Asset, AssetCategory, HistoryEntry } from '../types';
import { EXCHANGE_RATES } from '../types';

const STORAGE_KEY = 'personal_assets';
const HISTORY_KEY = 'assets_history';

export function useAssets() {
  const [assets, setAssets] = useState<Asset[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const toTWD = useCallback((amount: number, currency: string) => {
    return amount * (EXCHANGE_RATES[currency] ?? 1);
  }, []);

  const totalTWD = assets.reduce(
    (sum, a) => sum + toTWD(a.amount, a.currency),
    0
  );

  const addAsset = useCallback(
    (data: Omit<Asset, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      const asset: Asset = { ...data, id: uuidv4(), createdAt: now, updatedAt: now };
      setAssets((prev) => [...prev, asset]);
    },
    []
  );

  const updateAsset = useCallback(
    (id: string, data: Partial<Omit<Asset, 'id' | 'createdAt'>>) => {
      setAssets((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, ...data, updatedAt: new Date().toISOString() } : a
        )
      );
    },
    []
  );

  const deleteAsset = useCallback((id: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const saveSnapshot = useCallback(() => {
    const entry: HistoryEntry = {
      id: uuidv4(),
      date: new Date().toISOString().slice(0, 10),
      totalTWD,
      snapshot: assets,
    };
    setHistory((prev) => {
      const filtered = prev.filter((h) => h.date !== entry.date);
      return [...filtered, entry].sort((a, b) => a.date.localeCompare(b.date));
    });
  }, [assets, totalTWD]);

  const getCategoryTotal = useCallback(
    (category: AssetCategory) =>
      assets
        .filter((a) => a.category === category)
        .reduce((sum, a) => sum + toTWD(a.amount, a.currency), 0),
    [assets, toTWD]
  );

  return {
    assets,
    history,
    totalTWD,
    addAsset,
    updateAsset,
    deleteAsset,
    saveSnapshot,
    getCategoryTotal,
    toTWD,
  };
}
