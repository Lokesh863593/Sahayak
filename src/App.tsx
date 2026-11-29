import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SahayakProvider } from './context/SahayakContext';
import { AppShell } from './components/AppShell';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { UploadPage } from './pages/UploadPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { VoiceAssistantPage } from './pages/VoiceAssistantPage';
import { ActionPlanPage } from './pages/ActionPlanPage';
import { CasesListPage } from './pages/CasesListPage';
import { CaseTrackingPage } from './pages/CaseTrackingPage';
import { RemindersPage } from './pages/RemindersPage';
import { HumanHelpPage } from './pages/HumanHelpPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  return (
    <SahayakProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/analysis/:docId" element={<AnalysisPage />} />
            <Route path="/ask" element={<VoiceAssistantPage />} />
            <Route path="/action-plan" element={<ActionPlanPage />} />
            <Route path="/action-plan/:caseId" element={<ActionPlanPage />} />
            <Route path="/cases" element={<CasesListPage />} />
            <Route path="/cases/:caseId" element={<CaseTrackingPage />} />
            <Route path="/case-tracking" element={<CaseTrackingPage />} />
            <Route path="/reminders" element={<RemindersPage />} />
            <Route path="/help" element={<HumanHelpPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SahayakProvider>
  );
}

export default App;
