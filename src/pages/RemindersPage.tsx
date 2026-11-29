import React, { useState } from 'react';
import { Bell, CalendarClock, CheckCircle2, Clock, Plus, Trash2 } from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';

export const RemindersPage: React.FC = () => {
  const {
    t,
    reminders,
    addReminder,
    toggleReminderCompleted,
    snoozeReminder,
    deleteReminder,
  } = useSahayak();

  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('20 Dec 2026');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addReminder({
      title: title.trim(),
      description: description.trim() || 'Civic service deadline',
      dueDate: dueDate.trim() || '20 Dec 2026',
      daysRemaining: 7,
      category: 'general',
      completed: false,
    });
    setTitle('');
    setDescription('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-on-surface">
            {t.reminders.title}
          </h1>
          <p className="text-base text-on-surface-variant mt-1">
            Stay ahead of payment due dates and document submission deadlines.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary hover:bg-primary/90 cursor-pointer"
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
          <span>{t.reminders.addReminder}</span>
        </button>
      </div>

      {/* Add Reminder Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-primary/40 bg-surface-container-lowest p-6 space-y-4 shadow-sm animate-surface-enter"
        >
          <h2 className="font-display text-lg font-bold text-on-surface">Create New Reminder</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="rem-title" className="block text-xs font-semibold text-on-surface-variant mb-1">
                Title
              </label>
              <input
                id="rem-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Ration Card Renewal"
                className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-low px-3.5 text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="rem-desc" className="block text-xs font-semibold text-on-surface-variant mb-1">
                Task Note
              </label>
              <input
                id="rem-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., Submit address proof"
                className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-low px-3.5 text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="rem-date" className="block text-xs font-semibold text-on-surface-variant mb-1">
                Due Date
              </label>
              <input
                id="rem-date"
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                placeholder="20 Dec 2026"
                className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-low px-3.5 text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="min-h-[44px] rounded-xl border border-outline-variant px-4 py-2 text-sm font-semibold text-on-surface cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-on-primary cursor-pointer"
            >
              Save Reminder
            </button>
          </div>
        </form>
      )}

      {/* Reminders List or Empty State */}
      {reminders.length === 0 ? (
        <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-12 text-center space-y-3">
          <Bell className="h-12 w-12 text-outline mx-auto" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-on-surface">No reminders yet</h2>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto">
            Add a reminder for a bill payment, pension verification, or municipal deadline so you
            never miss an important date.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reminders.map((rem) => {
            const urgent = !rem.completed && rem.daysRemaining <= 4;
            return (
              <article
                key={rem.id}
                className={`rounded-2xl border p-6 transition-colors ${
                  rem.completed
                    ? 'border-secondary/35 bg-secondary-container/30'
                    : urgent
                    ? 'border-tertiary/45 bg-tertiary-container/45'
                    : 'border-outline-variant bg-surface-container-lowest'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2
                        className={`font-display text-xl font-bold ${
                          rem.completed ? 'line-through text-on-surface-variant' : 'text-on-surface'
                        }`}
                      >
                        {rem.title}
                      </h2>
                      {rem.completed ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.reminders.completed}
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                            urgent
                              ? 'bg-tertiary text-on-tertiary'
                              : 'bg-primary-container text-on-primary-container'
                          }`}
                        >
                          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                          {rem.daysRemaining} days remaining
                        </span>
                      )}
                    </div>
                    <p className="text-base text-on-surface-variant">{rem.description}</p>
                    <p className="font-mono text-sm font-semibold text-on-surface tabular-nums">
                      Due: {rem.dueDate}
                      {rem.snoozedUntil ? ` • ${rem.snoozedUntil}` : ''}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleReminderCompleted(rem.id)}
                      className={`inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                        rem.completed
                          ? 'border border-outline-variant bg-surface-container-lowest text-on-surface'
                          : 'bg-secondary text-on-secondary hover:bg-secondary/90'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>{rem.completed ? 'Reopen' : t.reminders.markDone}</span>
                    </button>

                    {!rem.completed && (
                      <button
                        type="button"
                        onClick={() => snoozeReminder(rem.id, 2)}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface hover:border-primary cursor-pointer"
                      >
                        <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                        <span>{t.reminders.snooze} (+2d)</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteReminder(rem.id)}
                      aria-label={`Delete ${rem.title}`}
                      className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-error/30 bg-error-container/50 px-4 py-2 text-sm font-semibold text-on-error-container hover:bg-error-container cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>{t.reminders.delete}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
