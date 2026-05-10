import { Flame } from 'lucide-react';

interface SavingsWarningModalProps {
  onClose: () => void;
}

export function SavingsWarningModal({ onClose }: SavingsWarningModalProps) {
  return (
    <div className="absolute inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-[2rem] p-6 space-y-6 animate-in slide-in-from-bottom">
        <div className="w-12 h-1.5 bg-muted rounded-full mx-auto" />

        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-warning/20 flex items-center justify-center">
            <Flame className="w-12 h-12 text-warning" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">
              You're about to break your streak
            </h2>

            <div className="py-4">
              <div className="text-5xl font-bold text-foreground">5</div>
              <p className="text-sm text-muted-foreground mt-1">
                weeks saved consistently
              </p>
            </div>

            <p className="text-sm text-muted-foreground">
              Withdrawing RM 150 will reset your streak back to zero
            </p>
          </div>

          <div className="bg-background border border-border rounded-2xl p-4">
            <p className="text-sm text-foreground">
              That's your entire month's savings — equivalent to{' '}
              <span className="font-semibold">17 bubble teas</span>
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onClose}
            className="w-full py-4 bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-2xl transition-colors"
          >
            Yes, withdraw RM 150
          </button>
          <button
            onClick={onClose}
            className="w-full py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl transition-colors"
          >
            Keep my streak 🔥
          </button>
        </div>
      </div>
    </div>
  );
}
