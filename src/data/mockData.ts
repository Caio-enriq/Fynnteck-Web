export const mockTransactions = [
  { id: '1', description: 'iFood — Almoço', category: 'Alimentação', categoryColor: '#FEF3C7', categoryIconColor: '#D97706', date: 'Hoje', amount: -45.90, method: 'Crédito', icon: 'utensils' },
  { id: '2', description: 'Uber — Trabalho', category: 'Transporte', categoryColor: '#DBEAFE', categoryIconColor: '#2563EB', date: 'Hoje', amount: -18.50, method: 'Débito', icon: 'car' },
  { id: '3', description: 'Farmácia São João', category: 'Saúde', categoryColor: '#DCFCE7', categoryIconColor: '#10B981', date: 'Ontem', amount: -89.90, method: 'PIX', icon: 'heart' },
  { id: '4', description: 'Netflix', category: 'Lazer', categoryColor: '#F3E8FF', categoryIconColor: '#9333EA', date: '01/06', amount: -55.90, method: 'Crédito', icon: 'star' },
  { id: '5', description: 'Mercado Extra', category: 'Alimentação', categoryColor: '#FEF3C7', categoryIconColor: '#D97706', date: '31/05', amount: -234.60, method: 'Débito', icon: 'utensils' },
];

export const mockCategories = [
  { id: '1', name: 'Alimentação', icon: 'utensils', fill: '#FEF3C7', iconColor: '#D97706', amount: 1218.00, count: 12 },
  { id: '2', name: 'Transporte', icon: 'car', fill: '#DBEAFE', iconColor: '#2563EB', amount: 765.30, count: 8 },
  { id: '3', name: 'Saúde', icon: 'heart', fill: '#DCFCE7', iconColor: '#10B981', amount: 626.00, count: 5 },
  { id: '4', name: 'Lazer', icon: 'star', fill: '#F3E8FF', iconColor: '#9333EA', amount: 521.70, count: 7 },
  { id: '5', name: 'Moradia', icon: 'home', fill: '#FFE4E6', iconColor: '#EF4444', amount: 1800.00, count: 2 },
  { id: '6', name: 'Pessoal', icon: 'user', fill: '#F0FDFA', iconColor: '#0D9488', amount: 351.50, count: 13 },
];

export const mockPaymentMethods = [
  { id: '1', name: 'Nubank', detail: 'Crédito · **** 4521', fill: '#F3E8FF', iconColor: '#9333EA', icon: 'credit-card' },
  { id: '2', name: 'Bradesco', detail: 'Débito · **** 2891', fill: '#DBEAFE', iconColor: '#2563EB', icon: 'credit-card' },
  { id: '3', name: 'PIX', detail: 'Chave: CPF', fill: '#DCFCE7', iconColor: '#10B981', icon: 'smartphone' },
  { id: '4', name: 'Dinheiro', detail: 'Em espécie', fill: '#FEF3C7', iconColor: '#D97706', icon: 'banknote' },
];

export const monthlyData = [
  { month: 'Jan', value: 1800 },
  { month: 'Fev', value: 2100 },
  { month: 'Mar', value: 2400 },
  { month: 'Abr', value: 1900 },
  { month: 'Mai', value: 3100 },
  { month: 'Jun', value: 3482 },
];

export const categoryDonutData = [
  { name: 'Alimentação', value: 35, color: '#2563EB' },
  { name: 'Transporte', value: 22, color: '#10B981' },
  { name: 'Saúde', value: 18, color: '#F59E0B' },
  { name: 'Lazer', value: 15, color: '#8B5CF6' },
  { name: 'Outros', value: 10, color: '#E2E8F0' },
];

export const weeklyTrendData = [
  { day: 'Seg', value: 120 },
  { day: 'Ter', value: 80 },
  { day: 'Qua', value: 340 },
  { day: 'Qui', value: 200 },
  { day: 'Sex', value: 580 },
  { day: 'Sáb', value: 420 },
  { day: 'Dom', value: 180 },
];

export const categoryAlerts = [
  { id: '1', name: 'Alimentação', icon: 'utensils', fill: '#FEF3C7', iconColor: '#D97706', spent: 760, limit: 1000, pct: 76, color: '#F59E0B' },
  { id: '2', name: 'Transporte', icon: 'car', fill: '#DBEAFE', iconColor: '#2563EB', spent: 306, limit: 800, pct: 40, color: '#2563EB' },
  { id: '3', name: 'Saúde', icon: 'heart', fill: '#DCFCE7', iconColor: '#10B981', spent: 570, limit: 600, pct: 95, color: '#EF4444' },
  { id: '4', name: 'Lazer', icon: 'star', fill: '#F3E8FF', iconColor: '#9333EA', spent: 348, limit: 500, pct: 67, color: '#10B981' },
];
