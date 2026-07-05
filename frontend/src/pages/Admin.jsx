import { useEffect, useState } from 'react';
import { getAdminAnalytics, getAdminUsers, addAdminExercise } from '../services/api';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [exercise, setExercise] = useState({ name: '', muscle: 'Chest', difficulty: 'Beginner', sets: '3 x 12', reps: '12', instructions: '', equipment: 'Bodyweight' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [usersRes, analyticsRes] = await Promise.all([getAdminUsers(), getAdminAnalytics()]);
        setUsers(usersRes.data);
        setAnalytics(analyticsRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await addAdminExercise(exercise);
      setMessage('Exercise added successfully');
      setExercise({ name: '', muscle: 'Chest', difficulty: 'Beginner', sets: '3 x 12', reps: '12', instructions: '', equipment: 'Bodyweight' });
    } catch (err) {
      setMessage('Unable to add exercise');
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Admin panel</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Manage users and analytics</h1>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-sm text-slate-400">Total members</p>
            <p className="mt-3 text-3xl font-semibold text-white">{analytics?.totalUsers || 0}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-sm text-slate-400">Saved progress</p>
            <p className="mt-3 text-3xl font-semibold text-white">{analytics?.totalProgress || 0}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-sm text-slate-400">Popular goal</p>
            <p className="mt-3 text-3xl font-semibold text-white">{analytics?.mostPopularGoal ? analytics.mostPopularGoal.replace(/\b\w/g, (c) => c.toUpperCase()) : '-'}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <h2 className="text-xl font-semibold text-white">Add exercise</h2>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <input value={exercise.name} onChange={(e) => setExercise({ ...exercise, name: e.target.value })} placeholder="Name" className="w-full rounded-3xl px-4 py-3 text-sm" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <select value={exercise.muscle} onChange={(e) => setExercise({ ...exercise, muscle: e.target.value })} className="w-full rounded-3xl px-4 py-3 text-sm">
                <option>Chest</option>
                <option>Back</option>
                <option>Shoulders</option>
                <option>Arms</option>
                <option>Legs</option>
                <option>Abs</option>
              </select>
              <select value={exercise.difficulty} onChange={(e) => setExercise({ ...exercise, difficulty: e.target.value })} className="w-full rounded-3xl px-4 py-3 text-sm">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input value={exercise.sets} onChange={(e) => setExercise({ ...exercise, sets: e.target.value })} placeholder="Sets" className="w-full rounded-3xl px-4 py-3 text-sm" />
              <input value={exercise.reps} onChange={(e) => setExercise({ ...exercise, reps: e.target.value })} placeholder="Reps" className="w-full rounded-3xl px-4 py-3 text-sm" />
            </div>
            <textarea value={exercise.instructions} onChange={(e) => setExercise({ ...exercise, instructions: e.target.value })} placeholder="Instructions" className="w-full rounded-3xl px-4 py-3 text-sm" rows="4" required />
            <input value={exercise.equipment} onChange={(e) => setExercise({ ...exercise, equipment: e.target.value })} placeholder="Equipment" className="w-full rounded-3xl px-4 py-3 text-sm" />
            {message && <p className="text-sm text-cyan-200">{message}</p>}
            <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Save exercise</button>
          </form>
        </div>

        <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
          <h2 className="text-xl font-semibold text-white">Members</h2>
          <div className="mt-6 space-y-3">
            {users.map((member) => (
              <div key={member._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{member.name}</p>
                    <p className="text-sm text-slate-400">{member.email}</p>
                  </div>
                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">{member.goal}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admin;
