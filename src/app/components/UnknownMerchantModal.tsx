import { useState } from 'react';
import { ShoppingCart, Gamepad2, Home, Wallet, Coffee } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface UnknownMerchantModalProps {
  onClose: () => void;
}

export function UnknownMerchantModal({ onClose }: UnknownMerchantModalProps) {
  const [selectedPocket, setSelectedPocket] = useState(0);
  const [remember, setRemember] = useState(true);

  const pockets = [
    { icon: Coffee, name: 'Takeaways', remaining: 150, disabled: false, iconColor: 'text-orange-400' },
    { icon: ShoppingCart, name: 'Groceries', remaining: 250, disabled: false, iconColor: 'text-green-400' },
    {
      icon: Gamepad2,
      name: 'Fun & Lifestyle',
      remaining: 0,
      disabled: true,
      label: 'empty',
      iconColor: 'text-purple-400',
    },
    { icon: Wallet, name: 'Savings', remaining: 150, disabled: false, iconColor: 'text-yellow-400' },
  ];

  return (
    <div className="absolute inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-[2rem] p-6 space-y-6 animate-in slide-in-from-bottom max-h-[90%] overflow-auto">
        <div className="w-12 h-1.5 bg-muted rounded-full mx-auto" />

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">
            Where is this from?
          </h2>
          <p className="text-sm text-muted-foreground">
            Help TabungAI learn your spending habits
          </p>
        </div>

        <div className="bg-background border border-border rounded-2xl p-4">
          <p className="text-sm text-foreground">
            <span className="font-semibold">MyBurgerLab</span> · RM 22.00 ·{' '}
            <span className="text-muted-foreground">Just now</span>
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">
            Which pocket should this come from?
          </p>
          <div className="space-y-3">
            {pockets.map((pocket, index) => {
              const Icon = pocket.icon;
              return (
                <button
                  key={index}
                  onClick={() => !pocket.disabled && setSelectedPocket(index)}
                  disabled={pocket.disabled}
                  className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                    pocket.disabled
                      ? 'opacity-50 cursor-not-allowed bg-muted/30 border-muted'
                      : selectedPocket === index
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
                        <div
                          className={`text-sm ${
                            pocket.disabled
                              ? 'text-destructive'
                              : 'text-muted-foreground'
                          }`}
                        >
                          {pocket.disabled
                            ? `RM ${pocket.remaining} left — ${pocket.label}`
                            : `RM ${pocket.remaining} left`}
                        </div>
                      </div>
                    </div>
                    {!pocket.disabled && (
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
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => setRemember(!remember)}
          className="flex items-center gap-3 w-full p-4 bg-background border border-border rounded-2xl hover:bg-muted/30 transition-colors"
        >
          <div
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              remember
                ? 'bg-primary border-primary'
                : 'bg-transparent border-muted'
            }`}
          >
            {remember && (
              <svg
                className="w-3 h-3 text-primary-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>
          <span className="text-sm text-foreground">
            Remember MyBurgerLab as Food next time
          </span>
        </button>

        <div className="space-y-3">
          <button
            onClick={onClose}
            className="w-full py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl transition-colors"
          >
            Assign to Pocket
          </button>
          <button
            onClick={onClose}
            className="w-full py-4 bg-transparent border border-border hover:bg-card text-foreground rounded-2xl transition-colors"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
