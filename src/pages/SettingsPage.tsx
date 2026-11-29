import React from 'react';
import {
  Accessibility,
  Bell,
  Globe,
  RotateCcw,
  Shield,
  User,
  Volume2,
} from 'lucide-react';
import { LANGUAGES } from '../data/translations';
import { useSahayak } from '../context/SahayakContext';
import { LanguageCode } from '../types/sahayak';

export const SettingsPage: React.FC = () => {
  const { t, settings, updateSettings, resetDemoData, pushToast } = useSahayak();

  const ToggleRow: React.FC<{
    id: string;
    label: string;
    description: string;
    checked: boolean;
    onChange: (next: boolean) => void;
  }> = ({ id, label, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-outline-variant/80 bg-surface-container-low/60 p-4">
      <div>
        <label htmlFor={id} className="text-[15px] font-bold text-on-surface cursor-pointer">
          {label}
        </label>
        <p className="text-xs text-on-surface-variant mt-0.5">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
          checked ? 'bg-secondary' : 'bg-outline/40'
        }`}
      >
        <span
          className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-on-surface">{t.settings.title}</h1>
        <p className="text-base text-on-surface-variant mt-1">
          Personalize language, voice guidance, alerts, and visual comfort settings.
        </p>
      </div>

      {/* Citizen Profile */}
      <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <User className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-on-surface">{t.settings.profile}</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="profile-name" className="block text-xs font-semibold text-on-surface-variant mb-1">
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={settings.name}
              onChange={(e) => updateSettings({ name: e.target.value })}
              className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-low px-3.5 text-sm font-semibold text-on-surface focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="profile-phone" className="block text-xs font-semibold text-on-surface-variant mb-1">
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="text"
              value={settings.phone}
              onChange={(e) => updateSettings({ phone: e.target.value })}
              className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-low px-3.5 font-mono text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="profile-loc" className="block text-xs font-semibold text-on-surface-variant mb-1">
              City / District
            </label>
            <input
              id="profile-loc"
              type="text"
              value={settings.location}
              onChange={(e) => updateSettings({ location: e.target.value })}
              className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-low px-3.5 text-sm text-on-surface focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Preferred Language */}
      <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Globe className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-on-surface">{t.settings.language}</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                updateSettings({ preferredLanguage: lang.code as LanguageCode });
                pushToast(`Language switched to ${lang.englishName}`, 'info');
              }}
              className={`min-h-[54px] rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                settings.preferredLanguage === lang.code
                  ? 'border-primary bg-primary-container text-on-primary-container font-bold'
                  : 'border-outline-variant bg-surface-container-low text-on-surface hover:border-primary'
              }`}
            >
              <span className="block text-base font-bold">{lang.nativeLabel}</span>
              <span className="block text-xs text-on-surface-variant">{lang.englishName}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Accessibility Settings */}
      <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Accessibility className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-on-surface">
            {t.settings.accessibility}
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <ToggleRow
            id="a11y-large-text"
            label={t.settings.largeText}
            description="Increases reading and button text size across every screen."
            checked={settings.largeText}
            onChange={(val) => updateSettings({ largeText: val })}
          />
          <ToggleRow
            id="a11y-high-contrast"
            label={t.settings.highContrast}
            description="Sharpens borders and deepens primary contrast for low vision."
            checked={settings.highContrast}
            onChange={(val) => updateSettings({ highContrast: val })}
          />
          <ToggleRow
            id="a11y-voice-first"
            label={t.settings.voiceFirstMode}
            description="Keeps a floating Ask Sahayak voice button visible on every page."
            checked={settings.voiceFirstMode}
            onChange={(val) => updateSettings({ voiceFirstMode: val })}
          />
          <ToggleRow
            id="a11y-reduced-motion"
            label={t.settings.reducedAnimations}
            description="Turns off transitions and pulsing voice animations."
            checked={settings.reducedAnimations}
            onChange={(val) => updateSettings({ reducedAnimations: val })}
          />
        </div>
      </section>

      {/* Voice & Notifications */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Volume2 className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-on-surface">{t.settings.voice}</h2>
          </div>

          <div>
            <p className="text-xs font-semibold text-on-surface-variant mb-2">Speaking Speed</p>
            <div className="grid grid-cols-3 gap-2">
              {(['slow', 'normal', 'fast'] as const).map((speed) => (
                <button
                  key={speed}
                  type="button"
                  onClick={() => updateSettings({ voiceSpeed: speed })}
                  className={`min-h-[44px] rounded-xl border text-sm font-semibold capitalize cursor-pointer ${
                    settings.voiceSpeed === speed
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container-low text-on-surface'
                  }`}
                >
                  {speed}
                </button>
              ))}
            </div>
          </div>

          <ToggleRow
            id="voice-auto-speak"
            label="Auto-Read Responses"
            description="Automatically speak Sahayak answers aloud."
            checked={settings.autoSpeakResponses}
            onChange={(val) => updateSettings({ autoSpeakResponses: val })}
          />
        </section>

        <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-on-surface">
              {t.settings.notifications}
            </h2>
          </div>

          <ToggleRow
            id="notif-deadlines"
            label="Deadline Reminders"
            description="Alert 3 days and 1 day before bill or notice due dates."
            checked={settings.notificationsEnabled}
            onChange={(val) => updateSettings({ notificationsEnabled: val })}
          />
          <ToggleRow
            id="notif-sms"
            label="SMS / WhatsApp Updates"
            description="Send simple language updates to your mobile number."
            checked={settings.smsAlertsEnabled}
            onChange={(val) => updateSettings({ smsAlertsEnabled: val })}
          />
        </section>
      </div>

      {/* Privacy & Prototype Controls */}
      <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Shield className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-on-surface">{t.settings.privacy}</h2>
        </div>

        <ToggleRow
          id="privacy-history"
          label="Keep Local Document History"
          description="Stores uploaded notices and action progress locally on this device."
          checked={settings.saveDocumentHistory}
          onChange={(val) => updateSettings({ saveDocumentHistory: val })}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-xs text-on-surface-variant">
            Running as an interactive local prototype. You can reset sample notices & cases anytime.
          </p>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-outline-variant px-4 py-2 text-sm font-semibold text-on-surface hover:border-primary cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </section>
    </div>
  );
};
