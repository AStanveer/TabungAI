import { useState } from 'react';
import { ArrowLeft, Home, ShoppingCart, Car, Coffee, ShoppingBag, Gamepad2, Wallet, Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface OnboardingPocketsProps {
  income: number;
  onBack: () => void;
  onActivate: () => void;
}

interface Pocket {
  id: string;
  icon: LucideIcon;
  name: string;
  amount: number;
  color: string;
}

export function OnboardingPockets({
  income,
  onBack,
  onActivate,
}: OnboardingPocketsProps) {
  const [pockets, setPockets] = useState<Pocket[]>([
    { id: '1', icon: Home, name: 'Rent & Bills', amount: 500, color: 'text-blue-400' },
    { id: '2', icon: ShoppingCart, name: 'Groceries', amount: 250, color: 'text-green-400' },
    { id: '3', icon: Coffee, name: 'Takeaways', amount: 200, color: 'text-orange-400' },
    { id: '4', icon: Car, name: 'Transport', amount: 150, color: 'text-cyan-400' },
    { id: '5', icon: ShoppingBag, name: 'Shopping', amount: 150, color: 'text-pink-400' },
    { id: '6', icon: Gamepad2, name: 'Fun & Lifestyle', amount: 100, color: 'text-purple-400' },
    { id: '7', icon: Wallet, name: 'Savings', amount: 150, color: 'text-yellow-400' },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAmount, setEditAmount] = useState('');
  const [editName, setEditName] = useState('');

  const totalAllocated = pockets.reduce((sum, p) => sum + p.amount, 0);
  const remaining = income - totalAllocated;

  const startEdit = (pocket: Pocket) => {
    setEditingId(pocket.id);
    setEditAmount(pocket.amount.toString());
    setEditName(pocket.name);
  };

  const saveEdit = (id: string) => {
    const amount = parseFloat(editAmount) || 0;
    const name = editName.trim() || 'Unnamed Pocket';
    setPockets(pockets.map(p => p.id === id ? { ...p, amount, name } : p));
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditAmount('');
    setEditName('');
  };

  const deletePocket = (id: string) => {
    setPockets(pockets.filter(p => p.id !== id));
  };

  const addPocket = () => {
    const newPocket: Pocket = {
      id: Date.now().toString(),
      icon: Wallet,
      name: 'New Pocket',
      amount: Math.min(100, remaining),
      color: 'text-cyan-400',
    };
    setPockets([...pockets, newPocket]);
    // Automatically open edit mode for the new pocket
    setEditingId(newPocket.id);
    setEditName('New Pocket');
    setEditAmount(Math.min(100, remaining).toString());
  };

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
          <h1 className="text-3xl font-bold text-foreground">
            Your money, organised
          </h1>
          <p className="text-muted-foreground">
            Here's how your RM{income.toLocaleString()} will be split
          </p>
        </div>

        <div className="flex-1 space-y-3 mb-4 overflow-auto">
          {pockets.map((pocket) => {
            const Icon = pocket.icon;
            const isEditing = editingId === pocket.id;
            const percentage = ((pocket.amount / income) * 100).toFixed(0);

            return (
              <div
                key={pocket.id}
                className="bg-card border border-border rounded-2xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center ${pocket.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground text-sm">
                        {pocket.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {percentage}% of total
                      </div>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="flex flex-col gap-2 flex-1">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-3 py-2 bg-background border border-border rounded-xl text-foreground text-sm"
                        placeholder="Pocket name"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={editAmount}
                          onChange={(e) => setEditAmount(e.target.value)}
                          className="flex-1 px-3 py-2 bg-background border border-border rounded-xl text-foreground text-sm"
                          placeholder="Amount"
                          autoFocus
                        />
                        <button
                          onClick={() => saveEdit(pocket.id)}
                          className="w-8 h-8 rounded-full bg-success/20 hover:bg-success/30 flex items-center justify-center"
                        >
                          <Check className="w-4 h-4 text-success" />
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="w-8 h-8 rounded-full bg-destructive/20 hover:bg-destructive/30 flex items-center justify-center"
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="text-lg font-bold text-foreground">
                        RM {pocket.amount}
                      </div>
                      <button
                        onClick={() => startEdit(pocket)}
                        className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center"
                      >
                        <Edit2 className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button
                        onClick={() => deletePocket(pocket.id)}
                        className="w-8 h-8 rounded-full hover:bg-destructive/20 flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </button>
                    </div>
                  )}
                </div>
                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}

          <button
            onClick={addPocket}
            className="w-full p-4 border-2 border-dashed border-border hover:border-primary rounded-2xl flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Add Pocket</span>
          </button>
        </div>

        <div className={`text-center mb-6 p-4 rounded-2xl ${remaining >= 0 ? 'bg-success/10 border border-success/30' : 'bg-destructive/10 border border-destructive/30'}`}>
          <p className="text-sm text-muted-foreground">
            {remaining >= 0 ? 'Remaining in main account' : 'Over allocated!'}
          </p>
          <p className={`text-2xl font-bold ${remaining >= 0 ? 'text-success' : 'text-destructive'}`}>
            RM {Math.abs(remaining).toFixed(0)}
          </p>
          {remaining < 0 && (
            <p className="text-xs text-destructive mt-1">
              Reduce pocket amounts by RM {Math.abs(remaining).toFixed(0)}
            </p>
          )}
        </div>

        <div className="space-y-6">
          <button
            onClick={onActivate}
            className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl transition-colors"
          >
            Activate Autopilot
          </button>

          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="w-2 h-2 rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}
