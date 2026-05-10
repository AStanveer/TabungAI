import { useState } from 'react';
import { OnboardingWelcome } from './components/OnboardingWelcome';
import { OnboardingIncome } from './components/OnboardingIncome';
import { OnboardingPockets } from './components/OnboardingPockets';
import { OnboardingGoal } from './components/OnboardingGoal';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Insights } from './components/Insights';
import { BorrowModal } from './components/BorrowModal';
import { UnknownMerchantModal } from './components/UnknownMerchantModal';
import { SavingsWarningModal } from './components/SavingsWarningModal';
import { DemoFlow } from './components/DemoFlow';

export type Screen =
  | 'welcome'
  | 'income'
  | 'pockets'
  | 'goal'
  | 'dashboard'
  | 'transactions'
  | 'insights'
  | 'demo';

export type Modal =
  | 'borrow'
  | 'unknown-merchant'
  | 'savings-warning'
  | null;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [activeModal, setActiveModal] = useState<Modal>(null);
  const [monthlyIncome, setMonthlyIncome] = useState(1500);
  const [savingsGoal, setSavingsGoal] = useState({ name: 'Trip with friends', target: 2000, saved: 150 });

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <OnboardingWelcome onNext={() => setCurrentScreen('income')} />;
      case 'income':
        return (
          <OnboardingIncome
            onBack={() => setCurrentScreen('welcome')}
            onNext={(income) => {
              setMonthlyIncome(income);
              setCurrentScreen('pockets');
            }}
          />
        );
      case 'pockets':
        return (
          <OnboardingPockets
            income={monthlyIncome}
            onBack={() => setCurrentScreen('income')}
            onActivate={() => setCurrentScreen('goal')}
          />
        );
      case 'goal':
        return (
          <OnboardingGoal
            onBack={() => setCurrentScreen('pockets')}
            onNext={(goalName, targetAmount) => {
              setSavingsGoal({ name: goalName, target: targetAmount, saved: 150 });
              setCurrentScreen('dashboard');
            }}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            onNavigate={(screen) => setCurrentScreen(screen)}
            onOpenBorrowModal={() => setActiveModal('borrow')}
            savingsGoal={savingsGoal}
          />
        );
      case 'transactions':
        return (
          <Transactions
            onNavigate={(screen) => setCurrentScreen(screen)}
          />
        );
      case 'insights':
        return (
          <Insights
            onNavigate={(screen) => setCurrentScreen(screen)}
            onOpenSavingsWarning={() => setActiveModal('savings-warning')}
          />
        );
      case 'demo':
        return <DemoFlow onClose={() => setCurrentScreen('dashboard')} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="relative w-full max-w-[390px] h-[844px] bg-background overflow-hidden rounded-[2.5rem] shadow-2xl">
        {renderScreen()}

        {activeModal === 'borrow' && (
          <BorrowModal onClose={() => setActiveModal(null)} />
        )}

        {activeModal === 'unknown-merchant' && (
          <UnknownMerchantModal onClose={() => setActiveModal(null)} />
        )}

        {activeModal === 'savings-warning' && (
          <SavingsWarningModal onClose={() => setActiveModal(null)} />
        )}
      </div>
    </div>
  );
}
