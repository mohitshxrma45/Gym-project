import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    fitnessLevel: 'beginner',
    goal: 'maintenance',
    workoutPreference: 'gym',
    dietPreference: 'non-veg'
  });
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register');
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-glow">
      <h1 className="text-3xl font-semibold text-white">Create your FitAI account</h1>
      <p className="mt-2 text-sm text-slate-400">Register and get personalized training plus nutrition insights.</p>
      <form onSubmit={onSubmit} className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="block text-sm text-slate-300">
          Full name
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full px-4 py-3" type="text" required />
        </label>
        <label className="block text-sm text-slate-300">
          Email
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full px-4 py-3" type="email" required />
        </label>
        <label className="block text-sm text-slate-300">
          Password
          <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-2 w-full px-4 py-3" type="password" required />
        </label>
        <label className="block text-sm text-slate-300">
          Age
          <input value={form.age} onChange={(e) => setForm({ ...form, age: +e.target.value })} className="mt-2 w-full px-4 py-3" type="number" min="14" />
        </label>
        <label className="block text-sm text-slate-300">
          Gender
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="mt-2 w-full px-4 py-3">
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block text-sm text-slate-300">
          Goal
          <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="mt-2 w-full px-4 py-3">
            <option value="fat loss">Fat loss</option>
            <option value="muscle gain">Muscle gain</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </label>
        <label className="block text-sm text-slate-300">
          Fitness level
          <select value={form.fitnessLevel} onChange={(e) => setForm({ ...form, fitnessLevel: e.target.value })} className="mt-2 w-full px-4 py-3">
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>
        <label className="block text-sm text-slate-300">
          Workout preference
          <select value={form.workoutPreference} onChange={(e) => setForm({ ...form, workoutPreference: e.target.value })} className="mt-2 w-full px-4 py-3">
            <option value="gym">Gym</option>
            <option value="home">Home</option>
          </select>
        </label>
        <label className="block text-sm text-slate-300">
          Diet preference
          <select value={form.dietPreference} onChange={(e) => setForm({ ...form, dietPreference: e.target.value })} className="mt-2 w-full px-4 py-3">
            <option value="non-veg">Non-veg</option>
            <option value="veg">Veg</option>
          </select>
        </label>
        <label className="block text-sm text-slate-300 sm:col-span-2">
          Height (cm)
          <input value={form.height} onChange={(e) => setForm({ ...form, height: +e.target.value })} className="mt-2 w-full px-4 py-3" type="number" />
        </label>
        <label className="block text-sm text-slate-300 sm:col-span-2">
          Weight (kg)
          <input value={form.weight} onChange={(e) => setForm({ ...form, weight: +e.target.value })} className="mt-2 w-full px-4 py-3" type="number" />
        </label>
        {error && <p className="text-sm text-rose-400 sm:col-span-2">{error}</p>}
        <button type="submit" className="sm:col-span-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Create account
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-400">
        Already a member? <Link className="text-cyan-300" to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default Register;
