import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex rounded-full bg-cyan-500/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
            FitAI Coach
          </span>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Smart fitness, nutrition, and progress tracking in one dashboard.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Plan workouts, track your body composition, generate meal plans, and chat with an AI fitness coach.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/register" className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Start free
            </Link>
            <Link to="/login" className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-500">
              Login
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-glow"
        >
          <div className="rounded-3xl bg-slate-950/80 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">Your new training partner</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Built for athletes who want growth with guidance.</h2>
            <ul className="mt-6 space-y-3 text-slate-300">
              <li>• Personalized workout schedules</li>
              <li>• Indian nutrition plans with calorie control</li>
              <li>• Track weight, body fat and consistency</li>
              <li>• AI coach answers fitness questions instantly</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
