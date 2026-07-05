import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login');
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-glow">
      <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
      <p className="mt-2 text-sm text-slate-400">Sign in to access your FitAI coaching dashboard.</p>
      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <label className="block text-sm text-slate-300">
          Email
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-2 w-full px-4 py-3"
            type="email"
            required
          />
        </label>
        <label className="block text-sm text-slate-300">
          Password
          <input
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="mt-2 w-full px-4 py-3"
            type="password"
            required
          />
        </label>
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <button type="submit" className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Login
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-400">
        New here? <Link className="text-cyan-300" to="/register">Create an account</Link>
      </p>
    </div>
  );
};

export default Login;
