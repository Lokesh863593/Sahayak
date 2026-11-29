import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  FileText,
  Headphones,
  ListChecks,
  Loader2,
  Mic,
  Send,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LANGUAGES } from '../data/translations';
import { useSahayak } from '../context/SahayakContext';
import { LanguageCode } from '../types/sahayak';

type VoiceState = 'ready' | 'listening' | 'processing' | 'speaking';

export const VoiceAssistantPage: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    activeDocument,
    activeCase,
    addReminder,
    settings,
    pushToast,
  } = useSahayak();

  const navigate = useNavigate();

  const [voiceState, setVoiceState] = useState<VoiceState>('ready');
  const [userQuestion, setUserQuestion] = useState<string>(t.voice.sampleQuestion);
  const [sahayakResponse, setSahayakResponse] = useState<string>(t.voice.sampleResponse);
  const [typedInput, setTypedInput] = useState('');

  useEffect(() => {
    setUserQuestion(t.voice.sampleQuestion);
    setSahayakResponse(t.voice.sampleResponse);
  }, [language, t.voice.sampleQuestion, t.voice.sampleResponse]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window) || !settings.autoSpeakResponses) {
      setVoiceState('speaking');
      window.setTimeout(() => setVoiceState('ready'), 2600);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langMeta = LANGUAGES.find((l) => l.code === language);
    utterance.lang = langMeta?.speechLocale ?? 'en-IN';
    utterance.rate =
      settings.voiceSpeed === 'slow' ? 0.82 : settings.voiceSpeed === 'fast' ? 1.12 : 0.96;
    utterance.onstart = () => setVoiceState('speaking');
    utterance.onend = () => setVoiceState('ready');
    utterance.onerror = () => setVoiceState('ready');
    window.speechSynthesis.speak(utterance);
  };

  const stopAllVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setVoiceState('ready');
  };

  const handleMicToggle = () => {
    if (voiceState === 'listening') {
      setVoiceState('processing');
      window.setTimeout(() => {
        const q = t.voice.sampleQuestion;
        const r = t.voice.sampleResponse;
        setUserQuestion(q);
        setSahayakResponse(r);
        speakText(r);
      }, 950);
      return;
    }

    if (voiceState === 'speaking') {
      stopAllVoice();
      return;
    }

    setVoiceState('listening');
    // Auto-complete simulated voice capture after 2.2s if user doesn't manually tap stop
    window.setTimeout(() => {
      setVoiceState((current) => {
        if (current !== 'listening') return current;
        window.setTimeout(() => {
          setUserQuestion(t.voice.sampleQuestion);
          setSahayakResponse(t.voice.sampleResponse);
          speakText(t.voice.sampleResponse);
        }, 900);
        return 'processing';
      });
    }, 2200);
  };

  const respondWithPrompt = (question: string, answer: string) => {
    setUserQuestion(question);
    setVoiceState('processing');
    window.setTimeout(() => {
      setSahayakResponse(answer);
      speakText(answer);
    }, 650);
  };

  const handleTypedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = typedInput.trim();
    if (!trimmed) return;
    setTypedInput('');
    const lower = trimmed.toLowerCase();
    let answer = t.voice.sampleResponse;
    if (lower.includes('document') || lower.includes('paper') || lower.includes('proof')) {
      answer = `For your ${activeDocument.docType} (${activeDocument.referenceNumber}), please keep these 3 items ready: ${activeDocument.requiredDocuments.join(', ')}.`;
    } else if (lower.includes('date') || lower.includes('when') || lower.includes('deadline')) {
      answer = `Your deadline is ${activeDocument.dueDate}. Please pay ${activeDocument.amountDue} or submit your clarification draft before this date.`;
    } else if (lower.includes('help') || lower.includes('human') || lower.includes('call')) {
      answer =
        'I can connect you with a human Sahayak advisor right away with your notice summary attached. Tap "Get Human Help" below anytime.';
    }
    respondWithPrompt(trimmed, answer);
  };

  const handleQuickAction = (type: 'explain' | 'docs' | 'next' | 'reminder' | 'human') => {
    if (type === 'explain') {
      respondWithPrompt(
        'Please explain this notice in simple words.',
        activeDocument.plainExplanation
      );
    } else if (type === 'docs') {
      respondWithPrompt(
        'What documents do I need to keep ready?',
        `You need ${activeDocument.requiredDocuments.length} items: ${activeDocument.requiredDocuments.join(', ')}.`
      );
    } else if (type === 'next') {
      respondWithPrompt(
        'What should I do next?',
        `Step 1 is reviewing the notice (${activeDocument.amountDue} due ${activeDocument.dueDate}). Next, collect your documents and create a billing clarification draft in your Action Plan.`
      );
    } else if (type === 'reminder') {
      addReminder({
        title: activeDocument.docType,
        description: `Action needed before ${activeDocument.dueDate}`,
        dueDate: activeDocument.dueDate,
        daysRemaining: activeCase.daysLeft,
        category: activeDocument.category === 'pension' ? 'pension' : 'electricity',
        completed: false,
        relatedCaseId: activeCase.id,
      });
      respondWithPrompt(
        'Set a reminder for this deadline.',
        `Done! I set a reminder for ${activeDocument.dueDate} so you receive alerts well in advance.`
      );
    } else {
      pushToast('Opening Human Help with your case details…', 'info');
      navigate('/help');
    }
  };

  const stateBadge = {
    ready: { label: t.voice.ready, style: 'bg-secondary-container text-on-secondary-container' },
    listening: { label: t.voice.listening, style: 'bg-primary text-on-primary' },
    processing: { label: t.voice.processing, style: 'bg-primary-container text-on-primary-container' },
    speaking: { label: t.voice.speaking, style: 'bg-secondary text-on-secondary' },
  }[voiceState];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header + Language Selector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-on-surface">{t.voice.title}</h1>
          <p className="mt-1 text-base text-on-surface-variant">{t.voice.subtitle}</p>
        </div>

        {/* 6 Language Selector */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Voice assistant language">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code as LanguageCode)}
              className={`min-h-[42px] rounded-full px-4 py-1.5 text-sm font-semibold border transition-colors cursor-pointer ${
                language === lang.code
                  ? 'bg-primary text-on-primary border-primary shadow-xs'
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary'
              }`}
            >
              {lang.nativeLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Center Voice Stage */}
      <section className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-10 shadow-sm text-center space-y-6">
        {/* Live Voice State Pill */}
        <div className="flex justify-center">
          <span
            aria-live="polite"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${stateBadge.style}`}
          >
            {voiceState === 'processing' && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            {voiceState === 'speaking' && (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
            {voiceState === 'listening' && (
              <span className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />
            )}
            {voiceState === 'ready' && (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{stateBadge.label}</span>
          </span>
        </div>

        {/* Large Centered Animated Microphone Button */}
        <div className="relative flex items-center justify-center py-4">
          {voiceState === 'listening' && (
            <span
              aria-hidden="true"
              className="absolute h-36 w-36 rounded-full bg-primary/25 animate-voice-ring"
            />
          )}
          {voiceState === 'speaking' && (
            <span
              aria-hidden="true"
              className="absolute h-36 w-36 rounded-full bg-secondary/25 animate-voice-ring"
            />
          )}

          <button
            type="button"
            onClick={handleMicToggle}
            aria-label={voiceState === 'listening' ? t.voice.tapToStop : t.voice.tapToSpeak}
            className={`relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer ${
              voiceState === 'listening'
                ? 'bg-primary text-on-primary ring-8 ring-primary-container'
                : voiceState === 'speaking'
                ? 'bg-secondary text-on-secondary ring-8 ring-secondary-container'
                : voiceState === 'processing'
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-primary text-on-primary hover:bg-primary/90'
            }`}
          >
            {voiceState === 'listening' ? (
              <Square className="h-10 w-10 mb-1" aria-hidden="true" />
            ) : voiceState === 'speaking' ? (
              <VolumeX className="h-11 w-11 mb-1" aria-hidden="true" />
            ) : (
              <Mic className="h-12 w-12 mb-1" aria-hidden="true" />
            )}
            <span className="text-xs font-bold uppercase tracking-wider">
              {voiceState === 'listening'
                ? 'Stop'
                : voiceState === 'speaking'
                ? 'Mute'
                : voiceState === 'processing'
                ? 'Wait'
                : 'Speak'}
            </span>
          </button>
        </div>

        {/* Audio Waveform Bars when Listening or Speaking */}
        {(voiceState === 'listening' || voiceState === 'speaking') && (
          <div className="flex items-center justify-center gap-1.5 h-8" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
              <span
                key={idx}
                className={`w-1.5 h-7 rounded-full animate-wave-bar ${
                  voiceState === 'speaking' ? 'bg-secondary' : 'bg-primary'
                }`}
                style={{ animationDelay: `${idx * 0.11}s` }}
              />
            ))}
          </div>
        )}

        <p className="text-sm font-medium text-on-surface-variant">
          {voiceState === 'listening' ? t.voice.tapToStop : t.voice.tapToSpeak}
        </p>

        {/* Conversation Guidance Cards (Friendly, accessible, non-chatbot feel) */}
        <div className="grid gap-4 text-left pt-2">
          <div className="rounded-2xl border border-outline-variant bg-surface-container-low p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-outline">
              You Asked ({activeDocument.docType})
            </p>
            <p className="mt-1.5 text-lg font-semibold text-on-surface">“{userQuestion}”</p>
          </div>

          <div className="rounded-2xl border-2 border-secondary/35 bg-secondary-container/45 p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                Sahayak Guidance
              </p>
              <button
                type="button"
                onClick={() => speakText(sahayakResponse)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1 text-xs font-semibold text-on-secondary cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Listen</span>
              </button>
            </div>
            <p className="text-lg leading-relaxed font-medium text-on-surface">
              {sahayakResponse}
            </p>
          </div>
        </div>

        {/* 5 Accessible Quick Guidance Buttons */}
        <div className="pt-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-outline mb-3 text-left">
            One-Tap Voice Shortcuts
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleQuickAction('explain')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-primary-container px-4 py-2.5 text-sm font-semibold text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{t.voice.explain}</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('docs')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-primary-container px-4 py-2.5 text-sm font-semibold text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.voice.requiredDocs}</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('next')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-secondary-container px-4 py-2.5 text-sm font-semibold text-on-secondary-container hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
            >
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              <span>{t.voice.whatShouldIDo}</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('reminder')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-tertiary-container px-4 py-2.5 text-sm font-semibold text-on-tertiary-container hover:bg-tertiary hover:text-on-tertiary transition-colors cursor-pointer"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span>{t.voice.setReminder}</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction('human')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-sm font-semibold text-on-surface hover:border-primary transition-colors cursor-pointer"
            >
              <Headphones className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{t.voice.getHumanHelp}</span>
            </button>
          </div>
        </div>

        {/* Optional Accessible Text Input Fallback */}
        <form onSubmit={handleTypedSubmit} className="pt-2 flex flex-col sm:flex-row gap-3">
          <label htmlFor="voice-text-fallback" className="sr-only">
            Or type your question
          </label>
          <input
            id="voice-text-fallback"
            type="text"
            value={typedInput}
            onChange={(e) => setTypedInput(e.target.value)}
            placeholder="Prefer typing? Ask about documents, due dates, or next steps…"
            className="h-13 flex-1 rounded-xl border border-outline-variant bg-surface-container-low px-4 text-base text-on-surface placeholder:text-outline focus:border-primary focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-on-primary hover:bg-primary/90 cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Ask</span>
          </button>
        </form>
      </section>

      {/* Direct Action Plan Link */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => navigate(`/action-plan/${activeCase.id}`)}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-semibold text-on-primary shadow-sm hover:bg-primary/90 cursor-pointer"
        >
          <ListChecks className="h-5 w-5" aria-hidden="true" />
          <span>Continue to Your Action Plan</span>
        </button>
      </div>
    </div>
  );
};
