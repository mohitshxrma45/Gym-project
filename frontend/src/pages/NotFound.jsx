import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-800 bg-slate-900 p-12 text-center shadow-glow">
    <h1 className="text-5xl font-semibold text-white">404</h1>
    <p className="mt-4 text-xl text-slate-300">Page not found.</p>
    <Link to="/dashboard" className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
      Return home
    </Link>
  </div>
);

export default NotFound;
