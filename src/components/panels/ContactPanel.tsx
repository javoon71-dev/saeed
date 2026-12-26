import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import { STUDIO_EMAIL } from '../../data/mainframeData';
import type { ContactMode } from '../../types';

interface ContactPanelProps {
  mode: ContactMode;
  prefillSubject?: string;
  onModeChange: (mode: ContactMode) => void;
}

const MODE_LABELS: { id: ContactMode; label: string }[] = [
  { id: 'pitch', label: 'Pitch an idea' },
  { id: 'apply', label: 'Apply' },
  { id: 'hello', label: 'Say hello' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPanel({ mode, prefillSubject = '', onModeChange }: ContactPanelProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefillSubject);
  const [timeline, setTimeline] = useState('Q1 / Q2 2027');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSubject(prefillSubject);
    setSubmitted(false);
    setError('');
  }, [prefillSubject, mode]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please add a brief note (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div
        className="flex flex-wrap items-center gap-1 rounded-lg bg-neutral-100 p-1 w-fit"
        role="tablist"
        aria-label="Inquiry type"
      >
        {MODE_LABELS.map((tab) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onModeChange(tab.id)}
              className={`rounded-md px-3.5 py-1.5 text-[14px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-black ${
                active
                  ? 'bg-white text-black font-medium shadow-xs'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {submitted ? (
        <div className="border-t border-b border-black/10 py-8 space-y-4" role="status">
          <div className="flex items-center gap-2.5 text-black">
            <Check className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h3 className="font-heading text-[22px]">Note received</h3>
          </div>
          <p className="text-[15px] leading-relaxed text-neutral-700 max-w-[54ch]">
            Thanks, {name.trim()}. Your {mode === 'apply' ? 'application' : 'message'} has been
            captured for this preview. A partner typically replies from{' '}
            <span className="text-black underline underline-offset-2">{STUDIO_EMAIL}</span> within
            two business days.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center rounded-full border border-black bg-white px-5 py-2 text-[14px] text-black whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] text-neutral-600">Name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Ellis"
                className="w-full rounded-none border-b border-black/25 bg-transparent py-2.5 text-[15px] text-black placeholder:text-neutral-400 focus:border-black focus:outline-none transition-colors duration-200"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] text-neutral-600">Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-none border-b border-black/25 bg-transparent py-2.5 text-[15px] text-black placeholder:text-neutral-400 focus:border-black focus:outline-none transition-colors duration-200"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] text-neutral-600">
              {mode === 'apply'
                ? 'Role or discipline'
                : mode === 'pitch'
                ? 'Project or topic'
                : 'Subject (optional)'}
            </span>
            <input
              type="text"
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={
                mode === 'apply'
                  ? 'Senior Design Engineer'
                  : mode === 'pitch'
                  ? 'New product launch website'
                  : 'Quick introduction'
              }
              className="w-full rounded-none border-b border-black/25 bg-transparent py-2.5 text-[15px] text-black placeholder:text-neutral-400 focus:border-black focus:outline-none transition-colors duration-200"
            />
          </label>

          {mode === 'pitch' && (
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] text-neutral-600">Target timeline</span>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-none border-b border-black/25 bg-transparent py-2.5 text-[15px] text-black focus:border-black focus:outline-none transition-colors duration-200"
              >
                <option value="Immediate (within 4 weeks)">Immediate (within 4 weeks)</option>
                <option value="Q1 / Q2 2027">Q1 / Q2 2027</option>
                <option value="Exploratory / Flexible">Exploratory / Flexible</option>
              </select>
            </label>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] text-neutral-600">
              {mode === 'apply'
                ? 'Portfolio link and brief note'
                : mode === 'pitch'
                ? 'What are we building?'
                : 'Message'}
            </span>
            <textarea
              name="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                mode === 'apply'
                  ? 'Share a link to your work and one project you are proud of.'
                  : mode === 'pitch'
                  ? 'Give us the core problem, scope, and what success looks like.'
                  : 'Say hello — we read every note.'
              }
              className="w-full resize-y rounded-none border-b border-black/25 bg-transparent py-2.5 text-[15px] leading-relaxed text-black placeholder:text-neutral-400 focus:border-black focus:outline-none transition-colors duration-200"
            />
          </label>

          {error && (
            <p className="text-[14px] text-red-700" role="alert">
              {error}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-black px-6 py-2.5 text-[15px] text-white whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
            >
              {mode === 'apply'
                ? 'Send application'
                : mode === 'pitch'
                ? 'Send pitch'
                : 'Send message'}
            </button>
          </div>
        </form>
      )}

      <div className="border-t border-black/10 pt-5 flex flex-wrap items-center justify-between gap-3 text-[14px] text-neutral-600">
        <span>Prefer direct email?</span>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition-opacity duration-200"
        >
          <span>{copied ? 'Copied: ' : ''}{STUDIO_EMAIL}</span>
          {copied ? (
            <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
