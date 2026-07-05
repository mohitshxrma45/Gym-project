import { useEffect, useState } from 'react';
import { updateProfile, getProfile } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, refreshProfile } = useAuth();
  const [form, setForm] = useState(user || {});
  const [message, setMessage] = useState('');

  useEffect(() => {
    setForm(user || {});
  }, [user]);

  const calculateBMI = () => {
    const height = form.height / 100;
    if (!height) return 0;
    return (form.weight / (height * height)).toFixed(1);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const updates = { ...form };
    delete updates.email;
    try {
      await updateProfile(updates);
      await refreshProfile();
      setMessage('Profile saved successfully');
    } catch (err) {
      setMessage('Unable to save profile');
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
        <h2 className="text-2xl font-semibold text-white">Your profile</h2>
        <p className="mt-2 text-slate-400">Update your fitness goals, body stats, and nutrition preferences.</p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-6 lg:grid-cols-2">
          {[
            { name: 'name', label: 'Name', type: 'text' },
            { name: 'age', label: 'Age', type: 'number' },
            { name: 'height', label: 'Height (cm)', type: 'number' },
            { name: 'weight', label: 'Weight (kg)', type: 'number' },
          ].map((field) => (
            <label key={field.name} className="block text-sm text-slate-300">
              {field.label}
              <input
                type={field.type}
                value={form[field.name] || ''}
                onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                className="mt-2 w-full px-4 py-3"
              />
            </label>
          ))}
          <label className="block text-sm text-slate-300">
            Gender
            <select value={form.gender || ''} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="mt-2 w-full px-4 py-3">
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="block text-sm text-slate-300">
            Fitness Level
            <select
              value={form.fitnessLevel || ''}
              onChange={(e) => setForm({ ...form, fitnessLevel: e.target.value })}
              className="mt-2 w-full px-4 py-3"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </label>
          <label className="block text-sm text-slate-300">
            Goal
            <select value={form.goal || ''} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="mt-2 w-full px-4 py-3">
              <option value="fat loss">Fat loss</option>
              <option value="muscle gain">Muscle gain</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </label>
          <label className="block text-sm text-slate-300">
            Workout Preference
            <select value={form.workoutPreference || ''} onChange={(e) => setForm({ ...form, workoutPreference: e.target.value })} className="mt-2 w-full px-4 py-3">
              <option value="gym">Gym</option>
              <option value="home">Home</option>
            </select>
          </label>
          <label className="block text-sm text-slate-300">
            Diet Preference
            <select value={form.dietPreference || ''} onChange={(e) => setForm({ ...form, dietPreference: e.target.value })} className="mt-2 w-full px-4 py-3">
              <option value="non-veg">Non-veg</option>
              <option value="veg">Veg</option>
            </select>
          </label>
          <label className="block text-sm text-slate-300">
            Daily calories target
            <input
              type="number"
              value={form.currentCalories || ''}
              onChange={(e) => setForm({ ...form, currentCalories: e.target.value })}
              className="mt-2 w-full px-4 py-3"
            />
          </label>
          <label className="block text-sm text-slate-300">
            Water intake (L)
            <input
              type="number"
              step="0.1"
              value={form.waterIntake || ''}
              onChange={(e) => setForm({ ...form, waterIntake: e.target.value })}
              className="mt-2 w-full px-4 py-3"
            />
          </label>
          <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-sm text-slate-400">BMI</p>
            <p className="mt-2 text-3xl font-semibold text-white">{calculateBMI()}</p>
            <p className="mt-2 text-sm text-slate-300">A BMI between 18.5 and 24.9 is generally healthy.</p>
          </div>
          {message && <p className="col-span-full text-sm text-cyan-200">{message}</p>}
          <button type="submit" className="col-span-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Save profile
          </button>
        </form>
      </section>
    </div>
  );
};

export default Profile;
