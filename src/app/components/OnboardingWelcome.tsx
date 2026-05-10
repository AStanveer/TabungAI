import { Wallet, Building2 } from 'lucide-react';

interface OnboardingWelcomeProps {
  onNext: () => void;
}

export function OnboardingWelcome({ onNext }: OnboardingWelcomeProps) {
  return (
    <div className="h-full flex flex-col items-center justify-between p-6 bg-background">
      <div className="flex-1 flex flex-col items-center justify-center gap-12">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
          <Wallet className="w-10 h-10 text-primary" />
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold text-foreground">TabungAI</h1>
          <p className="text-lg text-muted-foreground">
            Give every Ringgit a job
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Powered by</span>
          <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
            <Building2 className="w-4 h-4 text-primary" />
          </div>
          <span>GXBank</span>
        </div>
      </div>

      <div className="w-full space-y-6">
        <button
          onClick={onNext}
          className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl transition-colors"
        >
          Get Started
        </button>

        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-muted" />
          <div className="w-2 h-2 rounded-full bg-muted" />
          <div className="w-2 h-2 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}
