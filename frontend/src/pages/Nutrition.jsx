import { useEffect, useState } from 'react';
import { generateMeal, getMeal } from '../services/api';

const Nutrition = () => {
  const [meal, setMeal] = useState(null);
  const [calories, setCalories] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getMeal();
        setMeal(data.message ? null : data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const onGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await generateMeal({ calories: calories ? Number(calories) : undefined });
      setMeal(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Nutrition</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">AI-powered meal planning</h1>
          </div>
          <form onSubmit={onGenerate} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="w-full rounded-full border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white sm:w-40"
            />
            <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              {loading ? 'Generating...' : 'Generate plan'}
            </button>
          </form>
        </div>
        <p className="mt-4 text-slate-300">Create a meal plan tailored to your goal and diet preferences.</p>
      </section>

      {meal ? (
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
            <h2 className="text-xl font-semibold text-white">Daily meal breakdown</h2>
            <div className="mt-6 space-y-4">
              {meal.meals.map((item) => (
                <div key={item.name} className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-white">{item.name}</p>
                    <span className="text-sm text-slate-400">{item.protein}g Protein</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{item.items.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
            <h2 className="text-xl font-semibold text-white">Plan summary</h2>
            <div className="mt-6 space-y-4 text-slate-300">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Goal</p>
                <p className="mt-2 text-lg font-semibold text-white">{meal.goal}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Calories</p>
                <p className="mt-2 text-lg font-semibold text-white">{meal.calories} kcal</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-400">Water target</p>
                <p className="mt-2 text-lg font-semibold text-white">{meal.waterIntake} L</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4 text-slate-300">
                {meal.nutritionNotes}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 text-slate-300 shadow-glow">
          <p>Your latest meal plan will appear here after generation.</p>
        </div>
      )}
    </div>
  );
};

export default Nutrition;
