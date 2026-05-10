import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface OnboardingIncomeProps {
  onBack: () => void;
  onNext: (income: number) => void;
}

export function OnboardingIncome({ onBack, onNext }: OnboardingIncomeProps) {
  const [income, setIncome] = useState(1500);
  const presets = [500, 1000, 1500, 2000];

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="p-6">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full hover:bg-card flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-between p-6 pt-0">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-foreground">
            What's your monthly income?
          </h1>
          <p className="text-muted-foreground">
            We'll split it into smart pockets automatically
          </p>
        </div>

        <div className="space-y-8">
          <div className="text-center space-y-4">
            <div className="text-6xl font-bold text-primary">
              RM {income.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">
              This includes allowance, salary or PTPTN
            </p>
          </div>

          <div className="flex gap-3 justify-center flex-wrap">
            {presets.map((preset) => (
              <button
                key={preset}
                onClick={() => setIncome(preset)}
                className={`px-6 py-3 rounded-full border transition-all ${
                  income === preset
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-card border-border text-foreground hover:border-primary'
                }`}
              >
                RM {preset.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <button
            onClick={() => onNext(income)}
            className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl transition-colors flex items-center justify-center gap-2"
          >
            Auto-split my money
            <span>→</span>
          </button>

          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}
