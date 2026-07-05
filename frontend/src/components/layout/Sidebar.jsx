import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Profile', to: '/profile' },
  { label: 'Workouts', to: '/workouts' },
  { label: 'Nutrition', to: '/nutrition' },
  { label: 'Progress', to: '/progress' },
  { label: 'Chatbot', to: '/chatbot' },
];

const Sidebar = () => {
  return (
    <motion.aside
      initial={{ x: -120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden lg:flex lg:w-72 xl:w-80 flex-col gap-6 border-r border-slate-800 bg-slate-950 p-6"
    >
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-cyan-300">FitAI Coach</h1>
        <p className="mt-2 text-sm text-slate-400">Smart fitness, nutrition and progress tracking in one place.</p>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-cyan-500/15 text-cyan-200' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto rounded-3xl border border-slate-800 bg-slate-900 p-5 text-sm text-slate-300">
        <p className="font-semibold text-slate-100">Tip</p>
        <p className="mt-2 text-sm">Log progress daily and ask the coach for tips to stay consistent.</p>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
