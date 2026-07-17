import React, { useState } from 'react';
import { MessageSquare, X, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface FeedbackEntry {
  id: string;
  name: string;
  email: string;
  category: string;
  text: string;
  createdAt: string;
}

const CATEGORIES = ['Bug', 'Suggestion', 'Feature Request', 'General'];

export function FeedbackButton() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', category: 'Suggestion', text: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.text.trim()) return;

    const entry: FeedbackEntry = {
      id: `fb_${Date.now()}`,
      name: form.name,
      email: form.email,
      category: form.category,
      text: form.text,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('careerDashboardFeedback') || '[]');
      localStorage.setItem('careerDashboardFeedback', JSON.stringify([...existing, entry]));
    } catch {}

    setSubmitted(true);
    toast.success('Feedback submitted! Thank you 🙏');

    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
      setForm({ name: '', email: '', category: 'Suggestion', text: '' });
    }, 2000);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open feedback"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 hover:shadow-2xl"
        style={{ background: '#f59e0b', color: '#1a1b26' }}
      >
        <MessageSquare className="w-5 h-5" />
      </button>

      {/* Modal overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-4 sm:p-6"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div
            className="w-full sm:w-[400px] rounded-2xl shadow-2xl overflow-hidden"
            style={{ background: '#1e1f2e', border: '1px solid #3a3b52' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #2a2b3d' }}>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" style={{ color: '#f59e0b' }} />
                <h3 className="font-semibold text-sm" style={{ color: '#e2e8f0' }}>Send Feedback</h3>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="w-6 h-6 rounded-md flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ color: '#7c8099' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-8 gap-3">
                  <CheckCircle2 className="w-12 h-12 text-green-400" />
                  <p className="font-medium" style={{ color: '#e2e8f0' }}>Thank you for your feedback!</p>
                  <p className="text-sm text-center" style={{ color: '#7c8099' }}>Your input helps make career.dashboard better.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium mb-1" style={{ color: '#9aa5ce' }}>Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors focus:ring-2 focus:ring-amber-500/30"
                      style={{ background: '#252637', border: '1px solid #3a3b52', color: '#e2e8f0' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1" style={{ color: '#9aa5ce' }}>
                      Email <span style={{ color: '#565f89' }}>(optional)</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors focus:ring-2 focus:ring-amber-500/30"
                      style={{ background: '#252637', border: '1px solid #3a3b52', color: '#e2e8f0' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1" style={{ color: '#9aa5ce' }}>Category</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors focus:ring-2 focus:ring-amber-500/30"
                      style={{ background: '#252637', border: '1px solid #3a3b52', color: '#e2e8f0' }}
                    >
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1" style={{ color: '#9aa5ce' }}>Feedback *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.text}
                      onChange={(e) => setForm({ ...form, text: e.target.value })}
                      placeholder="What's on your mind? Bug, idea, or anything else..."
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none transition-colors focus:ring-2 focus:ring-amber-500/30"
                      style={{ background: '#252637', border: '1px solid #3a3b52', color: '#e2e8f0' }}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full font-semibold"
                    style={{ background: '#f59e0b', color: '#1a1b26' }}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Feedback
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
