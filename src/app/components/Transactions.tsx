import { ArrowLeft, Home as HomeIcon, Receipt, TrendingUp, User, Coffee, Car, ShoppingBag, ShoppingCart, Briefcase, AlertTriangle } from 'lucide-react';
import type { Screen } from '../App';
import type { LucideIcon } from 'lucide-react';

interface TransactionsProps {
  onNavigate: (screen: Screen) => void;
}

export function Transactions({ onNavigate }: TransactionsProps) {
  const transactions = [
    {
      icon: Coffee,
      merchant: 'Tealive',
      date: '8 May',
      pocket: 'Takeaways',
      amount: -8.9,
      iconColor: 'text-orange-400',
    },
    {
      icon: Car,
      merchant: 'Grab',
      date: '7 May',
      pocket: 'Transport',
      amount: -12.5,
      iconColor: 'text-cyan-400',
    },
    {
      icon: ShoppingBag,
      merchant: 'Shopee',
      date: '6 May',
      pocket: 'Shopping',
      amount: -67.0,
      iconColor: 'text-pink-400',
    },
    {
      icon: ShoppingCart,
      merchant: 'Jaya Grocer',
      date: '5 May',
      pocket: 'Groceries',
      amount: -43.2,
      iconColor: 'text-green-400',
    },
    {
      icon: Coffee,
      merchant: 'Tealive',
      date: '3 May',
      pocket: 'Takeaways',
      amount: -8.9,
      iconColor: 'text-orange-400',
    },
    {
      icon: Coffee,
      merchant: 'Tealive',
      date: '1 May',
      pocket: 'Takeaways',
      amount: -8.9,
      iconColor: 'text-orange-400',
    },
  ];

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex-1 overflow-auto">
        <div className="sticky top-0 bg-background border-b border-border p-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('dashboard')}
                className="w-10 h-10 rounded-full hover:bg-card flex items-center justify-center"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
              <h1 className="text-xl font-bold text-foreground">
                Transactions
              </h1>
            </div>
            <button className="px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground hover:bg-muted">
              May 2026
            </button>
          </div>
        </div>

        <div className="p-6 pt-4 space-y-4">
          <div className="bg-success/10 border border-success/30 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-success" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    Salary Credited
                  </div>
                  <div className="text-xs text-muted-foreground">
                    9 May 2026
                  </div>
                </div>
              </div>
              <div className="text-lg font-bold text-success">+RM 1,500</div>
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-success/20 rounded-full text-xs text-success">
              <span>✓</span>
              <span>Autopilot activated</span>
            </div>
          </div>

          <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <p className="text-sm text-foreground">
              Fun & Lifestyle pocket is empty — RM 0 remaining
            </p>
          </div>

          <div className="space-y-3">
            {transactions.map((tx, index) => {
              const Icon = tx.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${tx.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {tx.merchant}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {tx.date}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs ${
                            tx.pocket === 'Takeaways'
                              ? 'bg-orange-500/20 text-orange-300'
                              : tx.pocket === 'Transport'
                              ? 'bg-cyan-500/20 text-cyan-300'
                              : tx.pocket === 'Shopping'
                              ? 'bg-pink-500/20 text-pink-300'
                              : 'bg-green-500/20 text-green-300'
                          }`}
                        >
                          {tx.pocket}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-destructive">
                    RM {Math.abs(tx.amount).toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="sticky bottom-[72px] mx-6 mb-4 bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-4 text-center text-sm">
          <span className="text-muted-foreground">Total spent </span>
          <span className="font-bold text-foreground">RM 1,244</span>
          <span className="text-muted-foreground"> · Saved </span>
          <span className="font-bold text-success">RM 150</span>
        </div>
      </div>

      <div className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-around p-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            <HomeIcon className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <Receipt className="w-5 h-5" />
            <span className="text-xs">Transactions</span>
          </button>
          <button
            onClick={() => onNavigate('insights')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs">Insights</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground">
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
