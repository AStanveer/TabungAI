import { useState } from 'react';
import { Home as HomeIcon, Receipt, TrendingUp, User, Bell, Gamepad2, Wallet, Flame, Car, AlertTriangle, ShoppingCart, Coffee, ShoppingBag } from 'lucide-react';
import type { Screen } from '../App';
import type { LucideIcon } from 'lucide-react';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
  onOpenBorrowModal: () => void;
  savingsGoal: { name: string; target: number; saved: number };
}

export function Dashboard({ onNavigate, onOpenBorrowModal, savingsGoal }: DashboardProps) {
  const [showNudge, setShowNudge] = useState(true);
  const [capSet, setCapSet] = useState(false);
  const pockets = [
    {
      icon: HomeIcon,
      name: 'Rent & Bills',
      remaining: 500,
      total: 500,
      percentage: 100,
      color: 'bg-success',
      iconColor: 'text-blue-400',
    },
    {
      icon: ShoppingCart,
      name: 'Groceries',
      remaining: 250,
      total: 250,
      percentage: 100,
      color: 'bg-success',
      iconColor: 'text-green-400',
    },
    {
      icon: Coffee,
      name: 'Takeaways',
      remaining: 150,
      total: 200,
      percentage: 75,
      color: 'bg-success',
      iconColor: 'text-orange-400',
    },
    {
      icon: Car,
      name: 'Transport',
      remaining: 130,
      total: 150,
      percentage: 87,
      color: 'bg-success',
      iconColor: 'text-cyan-400',
    },
    {
      icon: ShoppingBag,
      name: 'Shopping',
      remaining: 80,
      total: 150,
      percentage: 53,
      color: 'bg-warning',
      iconColor: 'text-pink-400',
    },
    {
      icon: Gamepad2,
      name: 'Fun & Lifestyle',
      remaining: 0,
      total: 100,
      percentage: 0,
      color: 'bg-destructive',
      iconColor: 'text-purple-400',
    },
    {
      icon: Wallet,
      name: 'Savings',
      remaining: 150,
      total: 150,
      percentage: 100,
      color: 'bg-success',
      iconColor: 'text-yellow-400',
    },
  ];

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-foreground">TabungAI</div>
            <button className="w-10 h-10 rounded-full hover:bg-card flex items-center justify-center">
              <Bell className="w-5 h-5 text-foreground" />
            </button>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Hey Anjum 👋
            </h2>
            <p className="text-sm text-muted-foreground">Friday, 9 May 2026</p>
          </div>

          <div className="bg-card border border-border rounded-3xl p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Spendable Balance</p>
            <div className="text-4xl font-bold text-foreground">RM 105</div>
            <p className="text-xs text-muted-foreground">
              RM 1,395 safely locked in pockets
            </p>
          </div>

          <div className="bg-destructive/10 border border-destructive/30 rounded-3xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  Fun & Lifestyle pocket is empty
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  RM 0 remaining of RM 100
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Your goal</p>
                <h3 className="text-xl font-bold text-foreground">{savingsGoal.name}</h3>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {Math.round((savingsGoal.saved / savingsGoal.target) * 100)}%
                </p>
              </div>
            </div>
            <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${(savingsGoal.saved / savingsGoal.target) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                RM {savingsGoal.saved} saved
              </span>
              <span className="text-foreground font-semibold">
                RM {savingsGoal.target} target
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Keep saving RM 150/month to reach your goal in {Math.ceil((savingsGoal.target - savingsGoal.saved) / 150)} months
            </p>
          </div>

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">
              My Pockets
            </h3>
            <button className="text-sm text-primary hover:underline">
              See all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {pockets.map((pocket, index) => {
              const Icon = pocket.icon;
              return (
                <div
                  key={index}
                  className={`bg-card border ${
                    pocket.percentage === 0
                      ? 'border-destructive/50'
                      : 'border-border'
                  } rounded-2xl p-4 space-y-3`}
                >
                  <div className={`w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center ${pocket.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {pocket.name}
                    </div>
                    <div className="text-lg font-bold text-foreground">
                      RM {pocket.remaining}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      of RM {pocket.total}
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${pocket.color} rounded-full`}
                      style={{ width: `${pocket.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-warning/20 to-warning/10 border border-warning/30 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-warning" />
            </div>
            <p className="text-sm font-medium text-foreground">
              5-week savings streak!
            </p>
          </div>

          {showNudge && !capSet && (
            <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
              <h4 className="font-semibold text-foreground">Heads up Anjum 👀</h4>
              <p className="text-sm text-muted-foreground">
                You've spent RM87 on takeaways this month. Want to set a RM100
                cap?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setCapSet(true);
                    setShowNudge(false);
                  }}
                  className="flex-1 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-colors"
                >
                  Set Cap
                </button>
                <button
                  onClick={() => setShowNudge(false)}
                  className="flex-1 py-2.5 bg-transparent border border-border hover:bg-card text-foreground rounded-xl transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {capSet && (
            <div className="bg-success/10 border border-success/30 rounded-2xl p-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                <Coffee className="w-5 h-5 text-success" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">
                  Takeaways cap set!
                </p>
                <p className="text-xs text-muted-foreground">
                  You'll be notified when you reach RM100/month
                </p>
              </div>
            </div>
          )}

          <button
            onClick={() => onNavigate('demo')}
            className="w-full bg-gradient-to-r from-primary to-accent border border-primary/30 rounded-2xl p-5 hover:opacity-90 transition-opacity"
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <div className="font-semibold text-primary-foreground">
                  View Demo Flow
                </div>
                <div className="text-sm text-primary-foreground/80">
                  See how Grab payment works
                </div>
              </div>
              <Car className="w-8 h-8 text-primary-foreground" />
            </div>
          </button>
        </div>
      </div>

      <div className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-around p-4">
          <button className="flex flex-col items-center gap-1 text-primary">
            <HomeIcon className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => onNavigate('transactions')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground"
          >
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
