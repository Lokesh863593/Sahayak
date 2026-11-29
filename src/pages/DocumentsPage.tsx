import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, FileSearch, FileText, Trash2, Upload, X } from 'lucide-react';
import { useSahayak } from '../context/SahayakContext';
import { StatusBadge } from '../components/StatusBadge';
import { DocumentItem } from '../types/sahayak';

export const DocumentsPage: React.FC = () => {
  const { t, documents, deleteDocument, setActiveDocumentId, setActiveCaseId } = useSahayak();
  const navigate = useNavigate();
  const [viewingDoc, setViewingDoc] = useState<DocumentItem | null>(null);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-on-surface">
            {t.documents.title}
          </h1>
          <p className="text-base text-on-surface-variant mt-1">
            All notices, bills, and official letters you have shared with Sahayak.
          </p>
        </div>

        <Link
          to="/upload"
          className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary hover:bg-primary/90"
        >
          <Upload className="h-5 w-5" aria-hidden="true" />
          <span>Upload Notice or Bill</span>
        </Link>
      </div>

      {documents.length === 0 ? (
        <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-12 text-center space-y-3">
          <FileText className="h-12 w-12 text-outline mx-auto" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-on-surface">
            Your document library is empty
          </h2>
          <p className="text-sm text-on-surface-variant">
            Upload an electricity bill, pension letter, or property tax notice to get started.
          </p>
          <Link
            to="/upload"
            className="inline-flex min-h-[48px] items-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary mt-2"
          >
            Upload Document
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 shadow-xs hover:border-primary/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-on-primary-container">
                    <FileText className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <StatusBadge status={doc.status} />
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-on-surface">{doc.docType}</h2>
                  <p className="text-xs font-semibold text-primary mt-0.5">{doc.department}</p>
                </div>

                <dl className="space-y-1.5 text-xs text-on-surface-variant pt-1 border-t border-outline-variant/60">
                  <div className="flex justify-between">
                    <dt>Date uploaded</dt>
                    <dd className="font-mono font-semibold text-on-surface">{doc.uploadedAt}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Related case</dt>
                    <dd className="font-mono font-semibold text-primary">{doc.referenceNumber}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Amount / Due</dt>
                    <dd className="font-mono font-semibold text-on-surface">
                      {doc.amountDue} • {doc.dueDate}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 pt-3 border-t border-outline-variant/60">
                <button
                  type="button"
                  onClick={() => setViewingDoc(doc)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-outline-variant px-2.5 py-2 text-xs font-semibold text-on-surface hover:border-primary cursor-pointer"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>{t.documents.view}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveDocumentId(doc.id);
                    setActiveCaseId(doc.relatedCaseId);
                    navigate(`/analysis/${doc.id}`);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-primary px-2.5 py-2 text-xs font-semibold text-on-primary hover:bg-primary/90 cursor-pointer"
                >
                  <FileSearch className="h-4 w-4" aria-hidden="true" />
                  <span>{t.documents.analyze}</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteDocument(doc.id)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-error/30 bg-error-container/50 px-2.5 py-2 text-xs font-semibold text-on-error-container hover:bg-error-container cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t.documents.delete}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Document Viewer Modal */}
      {viewingDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-viewer-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <div className="w-full max-w-xl rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 shadow-2xl space-y-4 animate-surface-enter">
            <div className="flex items-center justify-between">
              <h2 id="doc-viewer-title" className="font-display text-xl font-bold text-on-surface">
                {viewingDoc.docType}
              </h2>
              <button
                type="button"
                onClick={() => setViewingDoc(null)}
                aria-label="Close document preview"
                className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-surface-container-low cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="rounded-2xl border border-outline-variant bg-surface-container-low p-4 space-y-2 max-h-80 overflow-y-auto font-mono text-xs text-on-surface">
              {viewingDoc.fullDocumentLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setViewingDoc(null)}
                className="min-h-[46px] rounded-xl border border-outline-variant px-4 py-2 text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = viewingDoc.id;
                  setViewingDoc(null);
                  navigate(`/analysis/${id}`);
                }}
                className="min-h-[46px] rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-on-primary cursor-pointer"
              >
                Open Full Analysis
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
