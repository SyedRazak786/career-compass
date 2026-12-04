import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Sparkles, Trash2, Bot, User, RefreshCw, CircleUserRound } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import MarkdownLite from '../components/MarkdownLite';
import { askCareerAdvisor, aiServiceInfo, NO_GUARANTEE_NOTE } from '../services/aiService';
import { readJSON, writeJSON, removeKey, STORAGE_KEYS } from '../services/storage';

const SAMPLE_QUESTIONS = [
  'Which career is best for me?',
  'What skills should I learn?',
  'How can I get my first job?',
  'Which programming language should I learn?',
  'How do I prepare for interviews?',
  'How can I improve my communication skills?',
  'What should I do after graduation?',
];

const WELCOME_MESSAGE = {
  role: 'assistant',
  content:
    "Hi! I'm **Career Compass**, your AI career mentor. 👋\n\nTell me about yourself in your profile, then ask anything — e.g. *\"Which career is best for me?\"*. My advice is practical and personalized, but I can't guarantee jobs, salaries or career success.",
  id: 'welcome',
};

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function Advisor() {
  const profile = readJSON(STORAGE_KEYS.profile, {}) || {};
  const hasProfile = Boolean(profile.name || (profile.technicalSkills || []).length || profile.careerGoals || profile.currentDegree);
  const aiInfo = aiServiceInfo();

  const [messages, setMessages] = useState(() => {
    const saved = readJSON(STORAGE_KEYS.chat, null);
    return Array.isArray(saved) && saved.length ? saved : [WELCOME_MESSAGE];
  });
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // persist chat
  useEffect(() => {
    writeJSON(STORAGE_KEYS.chat, messages);
  }, [messages]);

  // auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isThinking]);

  async function sendMessage(question) {
    const q = String(question || '').trim();
    if (!q || isThinking) return;

    const userMessage = { role: 'user', content: q, id: makeId() };
    const history = messages.filter((m) => m.role === 'user' || m.role === 'assistant').map((m) => ({ role: m.role, content: m.content }));

    setMessages((m) => [...m, userMessage]);
    setInput('');
    setIsThinking(true);

    try {
      const result = await askCareerAdvisor(q, profile, { history });
      const assistantMessage = { role: 'assistant', content: result.text, id: makeId(), intent: result.intent };
      setMessages((m) => [...m, assistantMessage]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: 'assistant', content: `Sorry — something went wrong. Please try again.\n\n${NO_GUARANTEE_NOTE}`, id: makeId() },
      ]);
    } finally {
      setIsThinking(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  function clearChat() {
    removeKey(STORAGE_KEYS.chat);
    setMessages([WELCOME_MESSAGE]);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <SectionHeader
          align="left"
          eyebrow="AI Career Advisor"
          title="Ask your personal AI career mentor"
          subtitle="Personalized, practical guidance based on your profile. No guarantees of jobs, salaries or career success."
        />

        {/* profile status */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {hasProfile ? (
            <span className="chip !border-emerald-200 !bg-emerald-50 !text-emerald-700 dark:!border-emerald-900 dark:!bg-emerald-950/50 dark:!text-emerald-300">
              <CircleUserRound className="h-3.5 w-3.5" /> Personalizing with your profile{profile.name ? `, ${profile.name}` : ''}
            </span>
          ) : (
            <Link to="/profile" className="chip !border-brand-200 !bg-brand-50 !text-brand-700 dark:!border-brand-900 dark:!bg-brand-950/50 dark:!text-brand-300">
              <CircleUserRound className="h-3.5 w-3.5" /> Add your profile for better answers
            </Link>
          )}
          <div className="flex items-center gap-2">
            <span className="chip" title="AI provider">
              <Sparkles className="h-3.5 w-3.5" /> {aiInfo.provider === 'remote' ? 'Connected AI' : 'Built-in mentor'} {aiInfo.provider === 'remote' && !aiInfo.remoteConfigured ? '(not configured)' : ''}
            </span>
            <button type="button" onClick={clearChat} className="btn-ghost !px-3 !py-1.5 text-xs" aria-label="Clear conversation">
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
        </div>

        {/* chat window */}
        <Card className="mt-4 flex h-[60vh] min-h-[420px] flex-col overflow-hidden">
          <div ref={scrollRef} className="scrollbar-thin flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" aria-live="polite" aria-label="Conversation">
            {messages.map((m) => (
              <div key={m.id} className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <span
                  className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                    m.role === 'user' ? 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-200' : 'bg-gradient-brand text-white'
                  }`}
                  aria-hidden="true"
                >
                  {m.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </span>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    m.role === 'user'
                      ? 'rounded-tr-sm bg-gradient-brand text-white'
                      : 'rounded-tl-sm bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {m.role === 'user' ? (
                    <p className="whitespace-pre-wrap text-sm">{m.content}</p>
                  ) : (
                    <MarkdownLite text={m.content} />
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white" aria-hidden="true">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 dark:bg-slate-800" aria-label="AI is thinking">
                  <span className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* input */}
          <form onSubmit={handleSubmit} className="border-t border-slate-200 p-3 dark:border-slate-800 sm:p-4">
            <div className="flex items-end gap-2">
              <label htmlFor="advisor-input" className="sr-only">Your question</label>
              <textarea
                id="advisor-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                rows={1}
                placeholder="Ask anything… e.g. Which career is best for me?"
                maxLength={1000}
                className="input max-h-32 min-h-[44px] flex-1 resize-none"
              />
              <Button type="submit" disabled={!input.trim() || isThinking} aria-label="Send message" className="!px-4">
                {isThinking ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400">Enter to send · Shift+Enter for a new line</p>
          </form>
        </Card>

        {/* sample questions */}
        <div className="mt-6">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                disabled={isThinking}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-brand-400 hover:text-brand-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:text-brand-300"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* honesty note */}
        <p className="mt-6 rounded-xl bg-slate-100 p-4 text-xs text-slate-500 dark:bg-slate-900 dark:text-slate-400">
          {NO_GUARANTEE_NOTE} Advice is generated to help you learn — always verify important decisions. No API key required; a real AI provider can be connected later through a secure backend (see <code className="rounded bg-white px-1 dark:bg-slate-800">src/services/aiService.js</code>). No secrets are stored in this app.
        </p>
      </motion.div>
    </div>
  );
}
