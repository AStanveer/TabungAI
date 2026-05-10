import { useState } from 'react';
import { Home as HomeIcon, Receipt, TrendingUp, User, Coffee, Sparkles, CheckCircle2 } from 'lucide-react';
import type { Screen } from '../App';

interface InsightsProps {
  onNavigate: (screen: Screen) => void;
  onOpenSavingsWarning: () => void;
}

export function Insights({
  onNavigate,
  onOpenSavingsWarning,
}: InsightsProps) {
  const [smartCapSet, setSmartCapSet] = useState(false);
  const chartData = [
    { id: 'rent', category: 'Rent', planned: 750, actual: 750 },
    { id: 'food', category: 'Food', planned: 300, actual: 280 },
    { id: 'fun', category: 'Fun', planned: 195, actual: 250 },
    { id: 'savings', category: 'Savings', planned: 150, actual: 150 },
  ];

  const maxValue = 800;
  const chartHeight = 200;
  const chartWidth = 320;
  const barWidth = 20;
  const barGap = 8;
  const groupGap = 30;

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Honest Mirror 🪞
            </h1>
            <p className="text-sm text-muted-foreground">April 2026</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5">
            <svg width="100%" height={chartHeight + 60} viewBox={`0 0 ${chartWidth} ${chartHeight + 60}`}>
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={`grid-${i}`}
                  x1="40"
                  y1={20 + (i * chartHeight) / 4}
                  x2={chartWidth}
                  y2={20 + (i * chartHeight) / 4}
                  stroke="#2d1b4e"
                  strokeDasharray="3 3"
                />
              ))}

              {/* Y-axis labels */}
              {[800, 600, 400, 200, 0].map((value, i) => (
                <text
                  key={`y-label-${value}`}
                  x="30"
                  y={25 + (i * chartHeight) / 4}
                  fill="#a78bfa"
                  fontSize="12"
                  textAnchor="end"
                >
                  {value}
                </text>
              ))}

              {/* Bars */}
              {chartData.map((item, index) => {
                const x = 50 + index * (barWidth * 2 + barGap + groupGap);
                const plannedHeight = (item.planned / maxValue) * chartHeight;
                const actualHeight = (item.actual / maxValue) * chartHeight;

                return (
                  <g key={item.id}>
                    {/* Planned bar */}
                    <rect
                      x={x}
                      y={20 + chartHeight - plannedHeight}
                      width={barWidth}
                      height={plannedHeight}
                      fill="#7c3aed"
                      rx="8"
                      ry="8"
                    />
                    {/* Actual bar */}
                    <rect
                      x={x + barWidth + barGap}
                      y={20 + chartHeight - actualHeight}
                      width={barWidth}
                      height={actualHeight}
                      fill="#a78bfa"
                      rx="8"
                      ry="8"
                    />
                    {/* X-axis label */}
                    <text
                      x={x + barWidth + barGap / 2}
                      y={chartHeight + 40}
                      fill="#a78bfa"
                      fontSize="12"
                      textAnchor="middle"
                    >
                      {item.category}
                    </text>
                  </g>
                );
              })}

              {/* Legend */}
              <g transform={`translate(100, ${chartHeight + 50})`}>
                <rect x="0" y="0" width="12" height="12" fill="#7c3aed" rx="2" />
                <text x="18" y="10" fill="#a78bfa" fontSize="12">
                  Planned
                </text>
                <rect x="80" y="0" width="12" height="12" fill="#a78bfa" rx="2" />
                <text x="98" y="10" fill="#a78bfa" fontSize="12">
                  Actual
                </text>
              </g>
            </svg>
          </div>

          <div className="bg-card border-l-4 border-l-destructive border-y border-r border-border rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center">
                <Coffee className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <div className="text-xl font-bold text-foreground">
                  RM 87 on takeaways
                </div>
                <p className="text-sm text-muted-foreground">
                  That's almost a week of groceries
                </p>
              </div>
            </div>
          </div>

          {!smartCapSet ? (
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Smart Suggestion</h3>
              </div>
              <p className="text-sm text-foreground">
                Cap Takeaways at RM100 → save RM100/month → RM1,200/year
              </p>
              <button
                onClick={() => setSmartCapSet(true)}
                className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-colors"
              >
                Set Smart Cap
              </button>
            </div>
          ) : (
            <div className="bg-success/10 border border-success/30 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Smart cap activated!
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Takeaways capped at RM100/month. You'll save RM1,200 this year!
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-success/10 border border-success/30 rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <p className="text-sm text-foreground">
                Savings pocket: perfectly on track! 5-week streak maintained
              </p>
            </div>
          </div>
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
          <button
            onClick={() => onNavigate('transactions')}
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            <Receipt className="w-5 h-5" />
            <span className="text-xs">Transactions</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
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
