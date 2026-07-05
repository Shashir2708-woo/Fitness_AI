import { useState } from 'react';
import { AppProvider, useApp } from './lib/store';
import { Onboarding } from './components/Onboarding';
import { HUDShell, type PageId } from './components/HUDShell';
import { NeuralBackground } from './components/NeuralBackground';
import { DashboardPage } from './pages/DashboardPage';
import { QuestPage } from './pages/QuestPage';
import { FitnessPage } from './pages/FitnessPage';
import { NutritionPage } from './pages/NutritionPage';
import { AICompanionPage } from './pages/AICompanionPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { LandingPage } from './components/LandingPage';

function AppContent() {
  const { state } = useApp();
  const [page, setPage] = useState<PageId>('dashboard');
  const [showLanding, setShowLanding] = useState(true);

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  if (!state.onboarded) {
    return <Onboarding />;
  }

  const pages: Record<PageId, React.ReactNode> = {
    dashboard: <DashboardPage />,
    quests: <QuestPage />,
    fitness: <FitnessPage />,
    nutrition: <NutritionPage />,
    ai: <AICompanionPage />,
    analytics: <AnalyticsPage />,
  };

  return (
    <>
      <NeuralBackground />
      <HUDShell page={page} onPageChange={setPage}>
        <div key={page} className="animate-rise relative z-10">
          {pages[page]}
        </div>
      </HUDShell>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
