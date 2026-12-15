import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { ProcedureItem, SITE_CONTENT } from '../data/siteContent';

interface ProcedureModalProps {
  procedure: ProcedureItem | null;
  onClose: () => void;
  onRequestEvaluation: (procedureTitle: string) => void;
}

export const ProcedureModal: React.FC<ProcedureModalProps> = ({
  procedure,
  onClose,
  onRequestEvaluation,
}) => {
  useEffect(() => {
    if (!procedure) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [procedure, onClose]);

  if (!procedure) return null;

  const waHref = `https://wa.me/${SITE_CONTENT.brand.whatsappNumber}?text=${encodeURIComponent(
    `Olá! Vim pelo site da Alinha Face e gostaria de saber mais sobre ${procedure.title}.`
  )}`;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="procedure-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="mono-badge">{procedure.code} · {procedure.category}</span>
            <h3 id="procedure-modal-title" className="t-title-lg" style={{ marginTop: 12 }}>
              {procedure.title}
            </h3>
            <p className="t-caption" style={{ color: 'var(--color-muted)', marginTop: 4 }}>
              {procedure.subtitle}
            </p>
          </div>
          <button
            type="button"
            className="nav-icon-btn"
            onClick={onClose}
            aria-label="Fechar detalhes do procedimento"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="modal-art-well">
          <img src={procedure.image} alt={procedure.imageAlt} />
        </div>

        <div className="modal-section">
          <span className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
            O QUE É
          </span>
          <p className="t-body" style={{ marginTop: 6 }}>
            {procedure.whatIs}
          </p>
        </div>

        <div className="modal-section">
          <span className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
            OBJETIVO CLÍNICO
          </span>
          <p className="t-body" style={{ marginTop: 6, color: 'var(--color-muted)' }}>
            {procedure.objective}
          </p>
        </div>

        <div className="modal-section">
          <span className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
            DIFERENCIAIS DO PROTOCOLO
          </span>
          <ul className="modal-list">
            {procedure.highlights.map((item) => (
              <li key={item} className="t-body-sm">
                <span className="modal-list-dot" aria-hidden="true">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-meta-grid">
          <div className="modal-meta-box">
            <div className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
              ESTRUTURA
            </div>
            <div className="t-body-sm" style={{ marginTop: 4 }}>
              {procedure.duration}
            </div>
          </div>
          <div className="modal-meta-box">
            <div className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
              ACOMPANHAMENTO
            </div>
            <div className="t-body-sm" style={{ marginTop: 4 }}>
              {procedure.recovery}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Falar no WhatsApp
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
          <button
            type="button"
            className="btn-primary"
            onClick={() => onRequestEvaluation(procedure.title)}
          >
            Agendar avaliação
          </button>
        </div>
      </div>
    </div>
  );
};
