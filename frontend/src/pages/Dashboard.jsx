import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getSnapshot, getWorkout, getMeal } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [snapshot, setSnapshot] = useState(null);
  const [workout, setWorkout] = useState(null);
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [snapRes, workoutRes, mealRes] = await Promise.all([getSnapshot(), getWorkout(), getMeal()]);
        setSnapshot(snapRes.data);
        setWorkout(workoutRes.data);
        setMeal(mealRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Your fitness snapshot</h1>
          </div>
          <div className="rounded-full bg-slate-950/90 px-4 py-2 text-sm text-slate-300">Premium plan activated</div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          {[
            { label: 'Current goal', value: snapshot?.currentGoal || user.goal },
            { label: 'Calories target', value: `${snapshot?.caloriesTarget || user.currentCalories} kcal` },
            { label: 'Daily streak', value: snapshot?.streak || user.streak || 0 },
            { label: 'Water target', value: `${snapshot?.waterIntake || 3.5} L` }
          ].map((item) => (
            <div key={item.label} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
              <p className="text-sm text-slate-400">{item.label}</p>
              <p className="mt-3 text-xl font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <motion.div whileHover={{ y: -4 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Workout summary</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Weekly preview</h2>
            </div>
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-cyan-200">Smart plan</span>
          </div>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Plan type</p>
              <p className="mt-2 text-lg font-semibold text-white">{workout?.planType || 'Loading...'}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {(workout?.schedule || []).slice(0, 3).map((day) => (
                <div key={day.day} className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{day.day}</p>
                  <p className="mt-2 font-semibold text-white">{day.focus}</p>
                  <p className="mt-2 text-sm text-slate-300">{day.exercises.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Nutrition snapshot</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Meal plan preview</h2>
          </div>
          <div className="mt-6 space-y-3">
            {(meal?.meals || []).slice(0, 3).map((item) => (
              <div key={item.name} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-white">{item.name}</p>
                  <span className="text-sm text-slate-400">{item.protein}g protein</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{item.items.join(', ')}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Tip</p>
            <p className="mt-2">Stay hydrated and aim for balanced meals around your daily calories.</p>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <motion.div whileHover={{ y: -4 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Program goal</p>
          <h3 className="mt-4 text-xl font-semibold text-white">{user.goal}</h3>
          <p className="mt-3 text-slate-300">This plan adapts to your profile and helps you progress sustainably.</p>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Best match</p>
          <h3 className="mt-4 text-xl font-semibold text-white">{user.fitnessLevel} plan</h3>
          <p className="mt-3 text-slate-300">Focused training for your preferred workout environment.</p>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Consistency</p>
          <h3 className="mt-4 text-xl font-semibold text-white">{snapshot?.streak || 0} days</h3>
          <p className="mt-3 text-slate-300">Keep logging workouts and nutrition for steady results.</p>
        </motion.div>
      </section>
    </div>
  );
};

export default Dashboard;
