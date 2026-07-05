import { useEffect, useState } from 'react';
import { getExercises, generateWorkout, getWorkout } from '../services/api';

const muscles = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Abs'];

const Workouts = () => {
  const [active, setActive] = useState('Chest');
  const [exercises, setExercises] = useState([]);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [exerciseError, setExerciseError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      setExerciseError(null);
      try {
        const { data } = await getExercises(active);
        setExercises(data);
      } catch (err) {
        console.error('Failed to load exercises:', err);
        setExercises([]);
        setExerciseError('Unable to load exercises right now. Please refresh or try again later.');
      }
    };
    fetch();
  }, [active]);

  useEffect(() => {
    const loadPlan = async () => {
      try {
        const { data } = await getWorkout();
        setPlan(data.message ? null : data);
      } catch (err) {
        setPlan(null);
      }
    };
    loadPlan();
  }, []);

  const createPlan = async () => {
    setLoading(true);
    try {
      const { data } = await generateWorkout();
      setPlan(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Workouts</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Select a muscle group</h1>
          </div>
          <button onClick={createPlan} className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            {loading ? 'Generating...' : 'Generate plan'}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {muscles.map((muscle) => (
            <button
              key={muscle}
              onClick={() => setActive(muscle)}
              className={`rounded-full px-5 py-3 text-sm transition ${active === muscle ? 'bg-cyan-500 text-slate-950' : 'bg-slate-950 text-slate-300 hover:bg-slate-800'}`}
            >
              {muscle}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.85fr]">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <h2 className="text-xl font-semibold text-white">Exercises for {active}</h2>
          {exerciseError ? (
            <p className="mt-4 text-red-400">{exerciseError}</p>
          ) : exercises.length === 0 ? (
            <p className="mt-4 text-slate-300">No exercises found for this muscle group yet.</p>
          ) : (
            <div className="mt-6 space-y-4">
              {exercises.map((item) => (
                <div key={item._id || item.name} className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">{item.difficulty} • {item.sets} • {item.reps}</p>
                    </div>
                    <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">{item.equipment}</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-300">{item.instructions}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <h2 className="text-xl font-semibold text-white">Your weekly workout plan</h2>
          {plan ? (
            <div className="mt-6 space-y-4">
              <p className="text-sm text-slate-400">{plan.notes}</p>
              {plan.schedule.map((day) => (
                <div key={day.day} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{day.day}</p>
                  <h3 className="mt-2 font-semibold text-white">{day.focus}</h3>
                  <p className="mt-2 text-sm text-slate-300">{day.exercises.join(', ')}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-slate-300">Generate a plan to preview your weekly workout schedule.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Workouts;
