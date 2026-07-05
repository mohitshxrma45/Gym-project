import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  return (
    <header className="flex flex-col gap-4 border-b border-slate-800 bg-slate-950/95 px-4 py-4 backdrop-blur lg:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Member dashboard</p>
          <h2 className="text-2xl font-semibold text-slate-100">Hello, {user?.name || 'Athlete'}</h2>
        </div>
        <button
          onClick={logout}
          className="rounded-full border border-cyan-500/40 bg-slate-900 px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-500/15"
        >
          Logout
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Goal</p>
          <p className="mt-2 text-lg font-semibold text-slate-100">{user?.goal || 'Maintenance'}</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Calories</p>
          <p className="mt-2 text-lg font-semibold text-slate-100">{user?.currentCalories || 2200} kcal</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Workout type</p>
          <p className="mt-2 text-lg font-semibold text-slate-100">{user?.workoutPreference || 'Gym'}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
