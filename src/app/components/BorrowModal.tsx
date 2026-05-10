import { useState } from 'react';
import { ShoppingCart, Home, Wallet, AlertTriangle, Car } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface BorrowModalProps {
  onClose: () => void;
}

export function BorrowModal({ onClose }: BorrowModalProps) {
  const [selectedPocket, setSelectedPocket] = useState(1);

  const pockets = [
    { icon: ShoppingCart, name: 'Groceries', remaining: 250, iconColor: 'text-green-400' },
    { icon: Car, name: 'Transport', remaining: 130, iconColor: 'text-cyan-400' },
    {
      icon: Wallet,
      name: 'Savings',
      remaining: 150,
      iconColor: 'text-yellow-400',
      warning: 'This will reset your savings goal progress',
    },
  ];

  return (
    <div className="absolute inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-[2rem] p-6 space-y-6 animate-in slide-in-from-bottom">
        <div className="w-12 h-1.5 bg-muted rounded-full mx-auto" />

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">
            Fun & Lifestyle pocket is empty
          </h2>
          <p className="text-sm text-muted-foreground">
            You need RM 12.50 for Grab. Borrow from another pocket?
          </p>
        </div>

        <div className="space-y-3">
          {pockets.map((pocket, index) => {
            const Icon = pocket.icon;
            return (
              <button
                key={index}
                onClick={() => setSelectedPocket(index)}
                className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                  selectedPocket === index
                    ? 'bg-primary/10 border-primary'
                    : 'bg-background border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${pocket.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {pocket.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        RM {pocket.remaining} remaining
                      </div>
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedPocket === index
                        ? 'border-primary bg-primary'
                        : 'border-muted'
                    }`}
                  >
                    {selectedPocket === index && (
                      <div className="w-2 h-2 bg-primary-foreground rounded-full" />
                    )}
                  </div>
                </div>
                {pocket.warning && (
                  <div className="flex items-center gap-2 mt-3 text-xs text-warning">
                    <AlertTriangle className="w-4 h-4" />
                    <p>{pocket.warning}</p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <button
            onClick={onClose}
            className="w-full py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl transition-colors"
          >
            Confirm Borrow
          </button>
          <button
            onClick={onClose}
            className="w-full py-4 bg-transparent border border-border hover:bg-card text-foreground rounded-2xl transition-colors"
          >
            Cancel payment
          </button>
        </div>
      </div>
    </div>
  );
}
