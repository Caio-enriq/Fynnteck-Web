import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navigator from './pages/Navigator'
import LoginPage from './pages/mobile/Login'
import DashboardPage from './pages/mobile/Dashboard'
import AddExpensePage from './pages/mobile/AddExpense'
import ExpenseListPage from './pages/mobile/ExpenseList'
import CategoriesPage from './pages/mobile/Categories'
import PaymentMethodsPage from './pages/mobile/PaymentMethods'
import AlertsConfigPage from './pages/mobile/AlertsConfig'
import SettingsPage from './pages/mobile/Settings'
import ExportReportsPage from './pages/mobile/ExportReports'
import EditExpensePage from './pages/mobile/EditExpense'
import AIInsightsMobilePage from './pages/mobile/AIInsightsMobile'
import WebDashboardPage from './pages/web/WebDashboard'
import AnalyticsPage from './pages/web/Analytics'
import AIInsightsWebPage from './pages/web/AIInsightsWeb'
import WebSettingsPage from './pages/web/WebSettings'
import UserFlowPage from './pages/UserFlow'
import WireframesPage from './pages/Wireframes'
import ComponentsLibraryPage from './pages/ComponentsLibrary'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigator />} />
        {/* Mobile Screens */}
        <Route path="/mobile/login" element={<LoginPage />} />
        <Route path="/mobile/dashboard" element={<DashboardPage />} />
        <Route path="/mobile/add-expense" element={<AddExpensePage />} />
        <Route path="/mobile/expenses" element={<ExpenseListPage />} />
        <Route path="/mobile/categories" element={<CategoriesPage />} />
        <Route path="/mobile/payment-methods" element={<PaymentMethodsPage />} />
        <Route path="/mobile/alerts" element={<AlertsConfigPage />} />
        <Route path="/mobile/settings" element={<SettingsPage />} />
        <Route path="/mobile/export" element={<ExportReportsPage />} />
        <Route path="/mobile/edit-expense" element={<EditExpensePage />} />
        <Route path="/mobile/ai-insights" element={<AIInsightsMobilePage />} />
        {/* Web Screens */}
        <Route path="/web/dashboard" element={<WebDashboardPage />} />
        <Route path="/web/analytics" element={<AnalyticsPage />} />
        <Route path="/web/ai-insights" element={<AIInsightsWebPage />} />
        <Route path="/web/settings" element={<WebSettingsPage />} />
        {/* System Pages */}
        <Route path="/user-flow" element={<UserFlowPage />} />
        <Route path="/wireframes" element={<WireframesPage />} />
        <Route path="/components" element={<ComponentsLibraryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
