import { useApp } from '../lib/store';
import { Apple, Droplets, Flame, Plus, Minus, Utensils, Coffee, Salad, Drumstick } from 'lucide-react';

interface MealPlan {
  meal: string; time: string; icon: typeof Utensils; color: string;
  items: { name: string; calories: number; protein: number }[];
  totalCalories: number; totalProtein: number;
}

const MEAL_PLANS: MealPlan[] = [
  { meal: 'Breakfast', time: '7:00 AM', icon: Coffee, color: '#d97706', items: [
    { name: 'Oatmeal with banana', calories: 350, protein: 12 },
    { name: '2 boiled eggs', calories: 140, protein: 12 },
    { name: 'Greek yogurt', calories: 100, protein: 15 },
  ], totalCalories: 590, totalProtein: 39 },
  { meal: 'Lunch', time: '12:30 PM', icon: Salad, color: '#34d399', items: [
    { name: 'Grilled chicken breast (150g)', calories: 250, protein: 35 },
    { name: 'Brown rice (1 cup)', calories: 220, protein: 5 },
    { name: 'Mixed vegetables', calories: 80, protein: 3 },
    { name: 'Olive oil dressing', calories: 120, protein: 0 },
  ], totalCalories: 670, totalProtein: 43 },
  { meal: 'Snack', time: '4:00 PM', icon: Apple, color: '#fb923c', items: [
    { name: 'Protein shake', calories: 180, protein: 25 },
    { name: 'Apple', calories: 95, protein: 0 },
    { name: 'Almonds (20g)', calories: 120, protein: 4 },
  ], totalCalories: 395, totalProtein: 29 },
  { meal: 'Dinner', time: '7:30 PM', icon: Drumstick, color: '#f97316', items: [
    { name: 'Salmon fillet (150g)', calories: 280, protein: 25 },
    { name: 'Sweet potato', calories: 130, protein: 2 },
    { name: 'Steamed broccoli', calories: 55, protein: 3 },
    { name: 'Quinoa (1/2 cup)', calories: 110, protein: 4 },
  ], totalCalories: 575, totalProtein: 34 },
];

const AFFORDABLE_PROTEINS = [
  { name: 'Eggs', cost: '$0.25/egg', protein: '6g per egg', color: '#d97706' },
  { name: 'Chicken Breast', cost: '$3/lb', protein: '31g per 100g', color: '#f43f5e' },
  { name: 'Greek Yogurt', cost: '$1/cup', protein: '15g per cup', color: '#fb923c' },
  { name: 'Lentils', cost: '$1.50/lb', protein: '9g per 100g', color: '#34d399' },
  { name: 'Tuna', cost: '$1/can', protein: '22g per can', color: '#ef4444' },
  { name: 'Cottage Cheese', cost: '$2/cup', protein: '14g per cup', color: '#f97316' },
];

export function NutritionPage() {
  const { state, addWater, addProtein, addCalories } = useApp();
  const waterGoal = 2500, proteinGoal = 150, calorieGoal = state.calorieTarget;
  const waterPct = Math.min(100, (state.waterIntake / waterGoal) * 100);
  const proteinPct = Math.min(100, (state.proteinIntake / proteinGoal) * 100);
  const caloriePct = Math.min(100, (state.caloriesConsumed / calorieGoal) * 100);

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Apple size={18} style={{ color: '#34d399' }} />
          </div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-wider text-ink-100">Nutrition System</h1>
        </div>
        <p className="text-sm text-ink-400">AI-personalized fuel for your evolution</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Droplets, label: 'Water', sub: 'Hydration', value: state.waterIntake, goal: `${waterGoal} ml`, pct: waterPct, color: '#fb923c', add: addWater, amounts: [250, 500] },
          { icon: Drumstick, label: 'Protein', sub: 'Muscle fuel', value: `${state.proteinIntake}g`, goal: `${proteinGoal}g`, pct: proteinPct, color: '#f43f5e', add: addProtein, amounts: [10, 25] },
          { icon: Flame, label: 'Calories', sub: 'Energy intake', value: state.caloriesConsumed, goal: `${calorieGoal} kcal`, pct: caloriePct, color: '#d97706', add: addCalories, amounts: [100, 300] },
        ].map(t => {
          const Icon = t.icon;
          return (
            <div key={t.label} className="neu-card rounded-2xl p-5 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg neu-icon flex items-center justify-center">
                    <Icon size={16} style={{ color: t.color }} />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-semibold text-ink-100">{t.label}</p>
                    <p className="text-[10px] text-ink-500">{t.sub}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-bold" style={{ color: t.color }}>{t.value}</p>
                  <p className="text-[10px] text-ink-500">/ {t.goal}</p>
                </div>
              </div>
              <div className="neu-bar mb-3" style={{ height: 8 }}>
                <div className="neu-bar-fill" style={{ width: `${t.pct}%`, background: `linear-gradient(90deg, ${t.color}aa, ${t.color})` }} />
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => t.add(t.amounts[0])} className="flex-1 py-2 rounded-lg neu-btn flex items-center justify-center gap-1 text-xs">
                  <Plus size={12} /> {t.amounts[0]}
                </button>
                <button onClick={() => t.add(t.amounts[1])} className="flex-1 py-2 rounded-lg neu-btn flex items-center justify-center gap-1 text-xs">
                  <Plus size={12} /> {t.amounts[1]}
                </button>
                <button onClick={() => t.add(-t.amounts[0])} className="px-3 py-2 rounded-lg neu-btn flex items-center justify-center text-xs">
                  <Minus size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="neu-card rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Utensils size={18} style={{ color: '#34d399' }} />
          </div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Today's Meal Plan</h2>
        </div>
        <div className="space-y-4">
          {MEAL_PLANS.map(plan => {
            const Icon = plan.icon;
            return (
              <div key={plan.meal} className="neu-surface-sm rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg neu-icon flex items-center justify-center">
                      <Icon size={18} style={{ color: plan.color }} />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-ink-100">{plan.meal}</h3>
                      <p className="text-[10px] text-ink-500">{plan.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-sm font-bold" style={{ color: plan.color }}>{plan.totalCalories} kcal</p>
                    <p className="text-[10px] text-ink-500">{plan.totalProtein}g protein</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {plan.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="text-ink-300">{item.name}</span>
                      <div className="flex items-center gap-3 text-ink-500">
                        <span>{item.calories} kcal</span>
                        <span style={{ color: '#f43f5e' }}>{item.protein}g</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="neu-inset rounded-xl p-4 text-center">
            <p className="font-display text-2xl font-bold gradient-text">{MEAL_PLANS.reduce((s, m) => s + m.totalCalories, 0)}</p>
            <p className="font-heading text-[10px] uppercase text-ink-500">Total Calories</p>
          </div>
          <div className="neu-inset rounded-xl p-4 text-center">
            <p className="font-display text-2xl font-bold" style={{ color: '#f43f5e' }}>{MEAL_PLANS.reduce((s, m) => s + m.totalProtein, 0)}g</p>
            <p className="font-heading text-[10px] uppercase text-ink-500">Total Protein</p>
          </div>
        </div>
      </div>

      <div className="neu-card rounded-2xl p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-xl neu-icon flex items-center justify-center">
            <Apple size={18} style={{ color: '#34d399' }} />
          </div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-ink-100">Affordable Protein Sources</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {AFFORDABLE_PROTEINS.map(p => (
            <div key={p.name} className="neu-surface-sm rounded-xl p-4">
              <div className="w-8 h-8 rounded-lg neu-icon flex items-center justify-center mb-2">
                <Drumstick size={14} style={{ color: p.color }} />
              </div>
              <h3 className="font-heading text-sm font-semibold text-ink-100">{p.name}</h3>
              <p className="text-xs text-ink-400 mt-1">{p.protein}</p>
              <p className="text-[10px] text-ink-500 mt-0.5">{p.cost}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
