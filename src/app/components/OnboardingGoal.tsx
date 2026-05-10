import { ArrowLeft, Plane, GraduationCap, Car, Home, Smartphone, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';

interface OnboardingGoalProps {
  onBack: () => void;
  onNext: (goal: string, targetAmount: number) => void;
}

interface Goal {
  id: string;
  icon: LucideIcon;
  name: string;
  suggestedAmount: number;
  color: string;
}

export function OnboardingGoal({ onBack, onNext }: OnboardingGoalProps) {
  const goals: Goal[] = [
    { id: 'trip', icon: Plane, name: 'Trip with friends', suggestedAmount: 2000, color: 'text-blue-400' },
    { id: 'laptop', icon: Smartphone, name: 'New laptop/phone', suggestedAmount: 3000, color: 'text-purple-400' },
    { id: 'course', icon: GraduationCap, name: 'Online course', suggestedAmount: 500, color: 'text-green-400' },
    { id: 'car', icon: Car, name: 'First car/bike', suggestedAmount: 5000, color: 'text-cyan-400' },
    { id: 'emergency', icon: Home, name: 'Emergency fund', suggestedAmount: 3000, color: 'text-orange-400' },
  ];

  const [selectedGoal, setSelectedGoal] = useState<Goal>(goals[0]);
  const [customAmount, setCustomAmount] = useState(selectedGoal.suggestedAmount.toString());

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

      <div className="flex-1 flex flex-col p-6 pt-0 overflow-auto">
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">
              Set a goal
            </h1>
          </div>
          <p className="text-muted-foreground">
            What are you saving for? We'll help you track progress
          </p>
        </div>

        <div className="flex-1 space-y-4 mb-6">
          {goals.map((goal) => {
            const Icon = goal.icon;
            const isSelected = selectedGoal.id === goal.id;

            return (
              <button
                key={goal.id}
                onClick={() => {
                  setSelectedGoal(goal);
                  setCustomAmount(goal.suggestedAmount.toString());
                }}
                className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                  isSelected
                    ? 'bg-primary/10 border-primary'
                    : 'bg-card border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center ${goal.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {goal.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Target: RM {goal.suggestedAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-muted'
                    }`}
                  >
                    {isSelected && (
                      <div className="w-2 h-2 bg-primary-foreground rounded-full" />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-3 mb-6">
          <label className="text-sm font-medium text-foreground">
            Target amount (optional)
          </label>
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground"
            placeholder="Enter amount"
          />
        </div>

        <div className="space-y-6">
          <button
            onClick={() => onNext(selectedGoal.name, parseInt(customAmount) || selectedGoal.suggestedAmount)}
            className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl transition-colors"
          >
            Continue
          </button>

          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
