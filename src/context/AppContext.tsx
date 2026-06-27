import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  mockTransactions,
  mockCategories,
  mockPaymentMethods,
  categoryAlerts
} from '../data/mockData';

export interface Transaction {
  id: string;
  description: string;
  category: string;
  categoryColor: string;
  categoryIconColor: string;
  date: string;
  amount: number;
  method: string;
  icon: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  fill: string;
  iconColor: string;
  amount: number;
  count: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  detail: string;
  fill: string;
  iconColor: string;
  icon: string;
}

export interface CategoryAlert {
  id: string;
  name: string;
  icon: string;
  fill: string;
  iconColor: string;
  spent: number;
  limit: number;
  pct: number;
  color: string;
}

interface AppContextType {
  transactions: Transaction[];
  categories: Category[];
  paymentMethods: PaymentMethod[];
  alerts: CategoryAlert[];
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (c: Omit<Category, 'id' | 'amount' | 'count'>) => void;
  addPaymentMethod: (m: Omit<PaymentMethod, 'id'>) => void;
  updateAlertLimit: (id: string, limit: number) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('fintrack_transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('fintrack_categories');
    return saved ? JSON.parse(saved) : mockCategories;
  });

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(() => {
    const saved = localStorage.getItem('fintrack_paymentMethods');
    return saved ? JSON.parse(saved) : mockPaymentMethods;
  });

  const [alerts, setAlerts] = useState<CategoryAlert[]>(() => {
    const saved = localStorage.getItem('fintrack_alerts');
    return saved ? JSON.parse(saved) : categoryAlerts;
  });

  // Keep localStorage in sync
  useEffect(() => {
    localStorage.setItem('fintrack_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('fintrack_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('fintrack_paymentMethods', JSON.stringify(paymentMethods));
  }, [paymentMethods]);

  useEffect(() => {
    localStorage.setItem('fintrack_alerts', JSON.stringify(alerts));
  }, [alerts]);

  // Dynamically update total spent and count in categories based on transactions
  useEffect(() => {
    const updatedCategories = categories.map(cat => {
      const catTransactions = transactions.filter(t => t.category.toLowerCase() === cat.name.toLowerCase());
      const totalAmount = catTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);
      return {
        ...cat,
        amount: totalAmount,
        count: catTransactions.length
      };
    });

    // Check if they are truly different to avoid infinite loop
    if (JSON.stringify(updatedCategories) !== JSON.stringify(categories)) {
      setCategories(updatedCategories);
    }

    // Sync alerts too
    const updatedAlerts = alerts.map(alert => {
      const catTransactions = transactions.filter(t => t.category.toLowerCase() === alert.name.toLowerCase());
      const spent = catTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);
      const pct = alert.limit > 0 ? Math.round((spent / alert.limit) * 100) : 0;
      let color = '#2563EB'; // Blue
      if (pct >= 90) color = '#EF4444'; // Red
      else if (pct >= 70) color = '#F59E0B'; // Orange

      return {
        ...alert,
        spent,
        pct,
        color
      };
    });

    if (JSON.stringify(updatedAlerts) !== JSON.stringify(alerts)) {
      setAlerts(updatedAlerts);
    }
  }, [transactions]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...t,
      id: Date.now().toString(),
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const editTransaction = (id: string, t: Partial<Transaction>) => {
    setTransactions(prev => prev.map(item => item.id === id ? { ...item, ...t } : item));
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(item => item.id !== id));
  };

  const addCategory = (c: Omit<Category, 'id' | 'amount' | 'count'>) => {
    const newCat: Category = {
      ...c,
      id: Date.now().toString(),
      amount: 0,
      count: 0
    };
    setCategories(prev => [...prev, newCat]);

    // Also add an alert config for it
    const newAlert: CategoryAlert = {
      id: newCat.id,
      name: newCat.name,
      icon: newCat.icon,
      fill: newCat.fill,
      iconColor: newCat.iconColor,
      spent: 0,
      limit: 500, // default limit
      pct: 0,
      color: '#2563EB'
    };
    setAlerts(prev => [...prev, newAlert]);
  };

  const addPaymentMethod = (m: Omit<PaymentMethod, 'id'>) => {
    const newMethod: PaymentMethod = {
      ...m,
      id: Date.now().toString()
    };
    setPaymentMethods(prev => [...prev, newMethod]);
  };

  const updateAlertLimit = (id: string, limit: number) => {
    setAlerts(prev => prev.map(item => {
      if (item.id === id) {
        const pct = limit > 0 ? Math.round((item.spent / limit) * 100) : 0;
        let color = '#2563EB';
        if (pct >= 90) color = '#EF4444';
        else if (pct >= 70) color = '#F59E0B';
        return { ...item, limit, pct, color };
      }
      return item;
    }));
  };

  const resetAllData = () => {
    setTransactions(mockTransactions);
    setCategories(mockCategories);
    setPaymentMethods(mockPaymentMethods);
    setAlerts(categoryAlerts);
  };

  return (
    <AppContext.Provider value={{
      transactions,
      categories,
      paymentMethods,
      alerts,
      addTransaction,
      editTransaction,
      deleteTransaction,
      addCategory,
      addPaymentMethod,
      updateAlertLimit,
      resetAllData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
