import { useEffect, useState } from 'react';
import { getChatHistory, sendChatMessage } from '../services/api';

const Chatbot = () => {
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadHistory = async () => {
    try {
      const { data } = await getChatHistory();
      setHistory(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { loadHistory(); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    try {
      await sendChatMessage({ message });
      setMessage('');
      await loadHistory();
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900 p-6 shadow-glow">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">AI chatbot</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Ask your fitness coach</h1>
          </div>
          <div className="rounded-full bg-slate-950/90 px-4 py-2 text-sm text-slate-300">Responses in seconds</div>
        </div>
        <p className="mt-4 text-slate-400">Try questions like “Best chest workout?” or “How much protein do I need?”</p>
      </div>
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-6 shadow-glow">
        <div className="space-y-4">
          {history.length === 0 ? (
            <p className="text-slate-400">No messages yet. Start the conversation with your coach.</p>
          ) : (
            history.map((item) => (
              <div key={item._id} className={`rounded-3xl p-4 ${item.role === 'assistant' ? 'bg-slate-900 text-cyan-100' : 'bg-slate-800 text-slate-100'}`}>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.role === 'assistant' ? 'Coach' : 'You'}</p>
                <p className="mt-2 text-sm leading-6">{item.message}</p>
              </div>
            ))
          )}
        </div>
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 rounded-full border border-slate-800 bg-slate-900 px-5 py-3 text-sm text-white"
            placeholder="Ask your coach anything..."
          />
          <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            {loading ? 'Sending...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
