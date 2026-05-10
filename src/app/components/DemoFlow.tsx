import { useState, useEffect } from 'react';
import { Car, CheckCircle2, ArrowDown, X } from 'lucide-react';

interface DemoFlowProps {
  onClose: () => void;
}

export function DemoFlow({ onClose }: DemoFlowProps) {
  const [step, setStep] = useState(0);
  const [pocketBalance, setPocketBalance] = useState(200);

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 1500);
      return () => clearTimeout(timer);
    } else if (step === 1) {
      const timer = setTimeout(() => setStep(2), 2000);
      return () => clearTimeout(timer);
    } else if (step === 2) {
      const timer = setTimeout(() => {
        setPocketBalance(182.5);
        setStep(3);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="absolute inset-0 z-50 bg-background">
      <div className="h-full flex flex-col p-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-foreground">Demo Flow</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-card flex items-center justify-center"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          {/* Step 0: Transaction initiated */}
          {step >= 0 && (
            <div
              className={`transition-all duration-500 ${
                step === 0 ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
              }`}
            >
              <div className="bg-card border border-border rounded-3xl p-8 text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center">
                  <Car className="w-10 h-10 text-green-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Grab Payment
                  </h3>
                  <p className="text-lg text-muted-foreground mt-2">
                    Processing...
                  </p>
                </div>
                <div className="text-4xl font-bold text-foreground">
                  RM 12.50
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Detecting pocket */}
          {step >= 1 && (
            <div
              className={`transition-all duration-500 ${
                step === 1 ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <ArrowDown className="w-8 h-8 text-primary animate-bounce" />
                <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6 text-center space-y-2">
                  <p className="text-sm text-primary font-semibold">
                    Auto-categorized to
                  </p>
                  <div className="flex items-center gap-3 justify-center">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-green-400">
                      <Car className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-foreground">
                      Transport
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Deducting from pocket */}
          {step >= 2 && (
            <div
              className={`transition-all duration-500 ${
                step === 2 ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
              }`}
            >
              <div className="bg-card border border-border rounded-3xl p-6 w-full max-w-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-green-400">
                    <Car className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">
                      Transport
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Deducting payment...
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Previous</span>
                    <span className="font-bold text-foreground">RM 200</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Payment</span>
                    <span className="font-bold text-destructive">
                      - RM 12.50
                    </span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">New Balance</span>
                    <span className="text-xl font-bold text-foreground">
                      RM {pocketBalance}
                    </span>
                  </div>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success rounded-full transition-all duration-1000"
                    style={{ width: `${(pocketBalance / 200) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Success */}
          {step >= 3 && (
            <div className="transition-all duration-500 scale-100 opacity-100">
              <div className="bg-success/10 border border-success/30 rounded-3xl p-8 text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-success/20 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-success" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Payment Complete!
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    RM 12.50 deducted from Transport pocket
                  </p>
                </div>
                <button
                  onClick={() => {
                    setStep(0);
                    setPocketBalance(200);
                  }}
                  className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-colors"
                >
                  Replay Demo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
