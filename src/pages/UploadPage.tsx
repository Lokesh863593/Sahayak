import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Camera,
  CheckCircle2,
  FileImage,
  FileText,
  FileUp,
  Loader2,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';
import { DocumentItem } from '../types/sahayak';

interface SamplePreset {
  id: string;
  label: string;
  department: string;
  docId: string;
  caseId: string;
  previewSummary: string;
}

const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'electricity',
    label: 'Electricity Bill / Disconnection Notice',
    department: 'Electricity Board',
    docId: 'doc-electricity-01',
    caseId: 'case-electricity-01',
    previewSummary: 'Notice EB-2026-45821 • ₹2,450 due by 12 Dec 2026',
  },
  {
    id: 'notice',
    label: 'Government Notice (Electricity Section 56)',
    department: 'Electricity Board',
    docId: 'doc-electricity-01',
    caseId: 'case-electricity-01',
    previewSummary: 'Final Reminder • Consumer No. 04219-88412',
  },
  {
    id: 'pension',
    label: 'Pension Letter',
    department: 'Social Welfare & Pension Directorate',
    docId: 'doc-pension-02',
    caseId: 'case-pension-02',
    previewSummary: 'Ref SWP-2026-19304 • Life Certificate due 18 Dec 2026',
  },
  {
    id: 'property',
    label: 'Property Tax Notice',
    department: 'Municipal Corporation Revenue Dept',
    docId: 'doc-property-03',
    caseId: 'case-property-03',
    previewSummary: 'Ref MCR-PT-2026-7740 • Assessment ₹4,120',
  },
];

export const UploadPage: React.FC = () => {
  const { t, documents, addUploadedDocument, setActiveDocumentId, setActiveCaseId, pushToast } =
    useSahayak();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const pdfInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [phase, setPhase] = useState<'idle' | 'analyzing' | 'ready'>('idle');
  const [analyzedDoc, setAnalyzedDoc] = useState<DocumentItem | null>(null);

  const runAnalysisSimulation = (docToAnalyze: DocumentItem, fileLabel: string, imgUrl?: string) => {
    setSelectedFileName(fileLabel);
    setPreviewImageUrl(imgUrl ?? null);
    setPhase('analyzing');

    window.setTimeout(() => {
      setActiveDocumentId(docToAnalyze.id);
      setActiveCaseId(docToAnalyze.relatedCaseId);
      setAnalyzedDoc(docToAnalyze);
      setPhase('ready');
      pushToast('Document read successfully!', 'success');
    }, 1500);
  };

  useEffect(() => {
    if (searchParams.get('demo') === 'electricity' && phase === 'idle') {
      const electricityDoc =
        documents.find((d) => d.id === 'doc-electricity-01') ?? documents[0];
      if (electricityDoc) {
        runAnalysisSimulation(
          electricityDoc,
          'Electricity_Disconnection_Notice_EB2026.pdf'
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleRealFile = (file: File) => {
    const isImage = file.type.startsWith('image/');
    const url = isImage ? URL.createObjectURL(file) : undefined;
    const lower = file.name.toLowerCase();

    const matchedExisting =
      lower.includes('pension')
        ? documents.find((d) => d.id === 'doc-pension-02')
        : lower.includes('tax') || lower.includes('property')
        ? documents.find((d) => d.id === 'doc-property-03')
        : documents.find((d) => d.id === 'doc-electricity-01');

    if (matchedExisting) {
      runAnalysisSimulation(matchedExisting, file.name, url);
      return;
    }

    const customDoc: DocumentItem = {
      id: `doc-custom-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      docType: 'Electricity Disconnection Notice',
      category: 'electricity',
      department: 'Electricity Board',
      referenceNumber: 'EB-2026-45821',
      amountDue: '₹2,450',
      dueDate: '12 December 2026',
      uploadedAt: '29 Nov 2026',
      status: 'Action Required',
      relatedCaseId: 'case-electricity-01',
      confidence: 95,
      warning: 'Payment or clarification is required before the due date.',
      requiredDocuments: ['Previous bill', 'Identity proof', 'Consumer number'],
      sourceSentence:
        'Failure to remit ₹2,450 or submit billing clarification on or before 12 December 2026 will result in temporary disconnection of Consumer No. 04219-88412.',
      fullDocumentLines: [
        `UPLOADED FILE: ${file.name}`,
        'STATE ELECTRICITY DISTRIBUTION BOARD — REF EB-2026-45821',
        'Outstanding Amount: ₹2,450.00 | Due Date: 12 December 2026',
        'Failure to remit ₹2,450 or submit billing clarification on or before 12 December 2026 will result in temporary disconnection of Consumer No. 04219-88412.',
      ],
      plainExplanation:
        'This notice says ₹2,450 is due by 12 December 2026. You can pay or request a meter clarification before that date.',
      nextStepsSummary: 'Keep previous bill, ID proof, and consumer number ready.',
    };
    addUploadedDocument(customDoc);
    runAnalysisSimulation(customDoc, file.name, url);
  };

  const handleSampleSelect = (preset: SamplePreset) => {
    const doc = documents.find((d) => d.id === preset.docId) ?? documents[0];
    if (doc) {
      runAnalysisSimulation(doc, `${preset.label}.pdf`);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-on-surface">
          {t.upload.title}
        </h1>
        <p className="text-base text-on-surface-variant">{t.upload.subtitle}</p>
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={pdfInputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleRealFile(f);
        }}
      />
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleRealFile(f);
        }}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleRealFile(f);
        }}
      />

      {/* Drag & Drop Zone */}
      <section
        aria-label="Document upload dropzone"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) handleRealFile(f);
        }}
        className={`rounded-3xl border-2 border-dashed p-8 sm:p-10 text-center transition-colors ${
          isDragging
            ? 'border-primary bg-primary-container/40'
            : 'border-outline-variant bg-surface-container-lowest'
        }`}
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
          <Upload className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="font-display mt-4 text-xl font-bold text-on-surface">
          {t.upload.dropHint}
        </h2>
        <p className="mt-1 text-sm text-on-surface-variant">
          Supports clear photos from your phone, WhatsApp images, or PDF letters
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl mx-auto">
          <button
            type="button"
            onClick={() => pdfInputRef.current?.click()}
            className="flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-primary px-5 py-3 text-[15px] font-semibold text-on-primary hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <FileUp className="h-5 w-5" aria-hidden="true" />
            <span>{t.upload.uploadPdf}</span>
          </button>
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl border-2 border-primary bg-surface-container-lowest px-5 py-3 text-[15px] font-semibold text-primary hover:bg-primary-container/30 transition-colors cursor-pointer"
          >
            <FileImage className="h-5 w-5" aria-hidden="true" />
            <span>{t.upload.uploadImage}</span>
          </button>
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-secondary px-5 py-3 text-[15px] font-semibold text-on-secondary hover:bg-secondary/90 transition-colors cursor-pointer"
          >
            <Camera className="h-5 w-5" aria-hidden="true" />
            <span>{t.upload.takePhoto}</span>
          </button>
        </div>
      </section>

      {/* Preview & Analysis Simulation Area */}
      {phase !== 'idle' && (
        <section
          aria-live="polite"
          className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-7 shadow-sm animate-surface-enter space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/70">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-outline">
                  Selected Document Preview
                </p>
                <p className="font-display text-base font-bold text-on-surface">
                  {selectedFileName}
                </p>
              </div>
            </div>

            {phase === 'analyzing' ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-1.5 text-sm font-semibold text-on-primary-container">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t.upload.readingDoc}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-4 py-1.5 text-sm font-semibold text-on-secondary-container">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Analysis Complete</span>
              </span>
            )}
          </div>

          {/* Document Preview Box */}
          <div className="grid gap-5 md:grid-cols-12 items-center">
            <div className="md:col-span-5 rounded-2xl border border-outline-variant bg-surface-container-low p-4">
              {previewImageUrl ? (
                <img
                  src={previewImageUrl}
                  alt="Uploaded document preview"
                  className="max-h-56 w-full rounded-xl object-contain bg-white"
                />
              ) : (
                <div className="rounded-xl bg-white p-4 border border-outline-variant/60 space-y-2 text-xs text-on-surface-variant font-mono">
                  <p className="font-bold text-on-surface text-sm">
                    {analyzedDoc?.department ?? 'Electricity Board'}
                  </p>
                  <p>REF: {analyzedDoc?.referenceNumber ?? 'EB-2026-45821'}</p>
                  <p className="rounded bg-tertiary-container/60 p-2 text-on-tertiary-container">
                    {analyzedDoc?.sourceSentence ??
                      'Notice of pending payment ₹2,450 due by 12 December 2026.'}
                  </p>
                </div>
              )}
            </div>

            <div className="md:col-span-7 space-y-4">
              {phase === 'analyzing' ? (
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-primary">
                    {t.upload.readingDoc}
                  </h3>
                  <p className="text-sm text-on-surface-variant">{t.upload.readingSub}</p>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container">
                    <div className="h-full w-2/3 rounded-full bg-primary animate-pulse" />
                  </div>
                </div>
              ) : (
                analyzedDoc && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-secondary font-semibold text-sm">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Found: {analyzedDoc.docType} ({analyzedDoc.confidence}% confidence)
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-surface-container-low p-3">
                        <p className="text-xs text-on-surface-variant">Amount Due</p>
                        <p className="font-mono text-lg font-bold text-on-surface tabular-nums">
                          {analyzedDoc.amountDue}
                        </p>
                      </div>
                      <div className="rounded-xl bg-surface-container-low p-3">
                        <p className="text-xs text-on-surface-variant">Due Date</p>
                        <p className="font-mono text-base font-bold text-tertiary tabular-nums">
                          {analyzedDoc.dueDate}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/analysis/${analyzedDoc.id}`)}
                      className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-on-primary shadow-sm hover:bg-primary/90 transition-colors cursor-pointer"
                    >
                      <span>{t.upload.viewAnalysis}</span>
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      )}

      {/* Supported Examples */}
      <section aria-labelledby="supported-examples-heading" className="space-y-4">
        <h2
          id="supported-examples-heading"
          className="font-display text-xl font-bold text-on-surface"
        >
          {t.upload.supportedTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSampleSelect(preset)}
              className="flex items-start gap-4 rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 text-left hover:border-primary hover:bg-primary-container/15 transition-colors cursor-pointer min-h-[96px]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-on-surface">{preset.label}</p>
                <p className="text-xs font-semibold text-primary mt-0.5">{preset.department}</p>
                <p className="text-xs text-on-surface-variant mt-1">{preset.previewSummary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
