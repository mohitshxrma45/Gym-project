import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { addProgress, getProgress } from '../services/api';

const Progress = () => {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ weight: '', bodyFat: '', calories: '', workoutCompleted: false, date: '' });
  const [message, setMessage] = useState('');

  const loadEntries = async () => {
    try {
      const { data } = await getProgress();
      setEntries(data.map((item) => ({
        date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        weight: item.weight,
        bodyFat: item.bodyFat,
        calories: item.calories,
      })));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { loadEntries(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProgress({
        weight: Number(form.weight),
        bodyFat: Number(form.bodyFat),
        calories: Number(form.calories),
        workoutCompleted: form.workoutCompleted,
        date: form.date || new Date().toISOString()
      });
      setMessage('Progress saved');
      setForm({ weight: '', bodyFat: '', calories: '', workoutCompleted: false, date: '' });
      loadEntries();
    } catch (err) {
      setMessage('Unable to save entry');
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Progress tracker</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Log your weekly results</h1>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-xl font-semibold text-white">Weekly consistency</h2>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={entries || []} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#1e293b" />
                  <XAxis dataKey="date" tick={{ fill: '#cbd5e1' }} />
                  <YAxis tick={{ fill: '#cbd5e1' }} />
                  <Tooltip wrapperStyle={{ backgroundColor: '#0f172a', borderRadius: '1rem', borderColor: '#334155' }} />
                  <Line type="monotone" dataKey="weight" stroke="#22d3ee" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="bodyFat" stroke="#f472b6" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-6">
            <h2 className="text-xl font-semibold text-white">New progress entry</h2>
            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              <label className="block text-sm text-slate-300">
                Weight (kg)
                <input type="number" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} className="mt-2 w-full px-4 py-3" required />
              </label>
              <label className="block text-sm text-slate-300">
                Body fat (%)
                <input type="number" value={form.bodyFat} onChange={(e) => setForm({ ...form, bodyFat: e.target.value })} className="mt-2 w-full px-4 py-3" />
              </label>
              <label className="block text-sm text-slate-300">
                Daily calories
                <input type="number" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} className="mt-2 w-full px-4 py-3" />
              </label>
              <label className="flex items-center gap-3 text-sm text-slate-300">
                <input type="checkbox" checked={form.workoutCompleted} onChange={(e) => setForm({ ...form, workoutCompleted: e.target.checked })} className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-500" />
                Workout completed today
              </label>
              <label className="block text-sm text-slate-300">
                Date
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="mt-2 w-full px-4 py-3" />
              </label>
              {message && <p className="text-sm text-cyan-200">{message}</p>}
              <button type="submit" className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Save entry</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Progress;
