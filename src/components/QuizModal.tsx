import React, { useEffect, useState } from 'react';
import { X, ArrowRight, ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteContent';

interface QuizModalProps {
  open: boolean;
  onClose: () => void;
  initialTopic?: string;
}

export const QuizModal: React.FC<QuizModalProps> = ({ open, onClose, initialTopic }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const questions = SITE_CONTENT.quiz.questions;
  const totalSteps = questions.length + 1;

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setAnswers(initialTopic ? { objetivo: initialTopic } : {});
    setName('');
    setPhone('');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, initialTopic, onClose]);

  if (!open) return null;

  const isSummaryStep = step === questions.length;
  const currentQuestion = questions[step];

  const handleSelectOption = (questionId: string, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
    setStep((prev) => Math.min(prev + 1, questions.length));
  };

  const buildWhatsappLink = () => {
    const lines = [
      'Olá! Preenchi a avaliação rápida no site da Alinha Face:',
      name ? `• Nome: ${name}` : '',
      phone ? `• Telefone: ${phone}` : '',
      answers.objetivo ? `• Interesse: ${answers.objetivo}` : '',
      answers.sintomas ? `• Contexto: ${answers.sintomas}` : '',
      answers.modalidade ? `• Modalidade: ${answers.modalidade}` : '',
    ].filter(Boolean);

    return `https://wa.me/${SITE_CONTENT.brand.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="mono-badge">{SITE_CONTENT.quiz.eyebrow}</span>
            <h3 id="quiz-modal-title" className="t-title-lg" style={{ marginTop: 12 }}>
              {SITE_CONTENT.quiz.title}
            </h3>
            <p className="t-body-sm" style={{ color: 'var(--color-muted)', marginTop: 6 }}>
              {SITE_CONTENT.quiz.subtitle}
            </p>
          </div>
          <button
            type="button"
            className="nav-icon-btn"
            onClick={onClose}
            aria-label="Fechar avaliação"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="quiz-progress" aria-label={`Etapa ${step + 1} de ${totalSteps}`}>
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <div
              key={idx}
              className={`quiz-bar-segment ${idx <= step ? 'is-done' : ''}`}
            />
          ))}
        </div>

        {!isSummaryStep && currentQuestion ? (
          <div style={{ marginTop: 24 }}>
            <div className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
              ETAPA 0{step + 1} DE 0{totalSteps}
            </div>
            <h4 className="t-title-md" style={{ marginTop: 10 }}>
              {currentQuestion.prompt}
            </h4>

            <div className="quiz-options">
              {currentQuestion.options.map((opt) => {
                const selected = answers[currentQuestion.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`quiz-option-btn t-body-sm ${selected ? 'is-selected' : ''}`}
                    onClick={() => handleSelectOption(currentQuestion.id, opt)}
                  >
                    <span>{opt}</span>
                    {selected ? <Check size={16} strokeWidth={1.75} /> : <ArrowRight size={15} strokeWidth={1.75} />}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div style={{ marginTop: 24 }}>
            <div className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
              ETAPA 0{totalSteps} DE 0{totalSteps} · ENVIO PARA A EQUIPE
            </div>
            <h4 className="t-title-md" style={{ marginTop: 10 }}>
              Deixe seu nome para agilizar o atendimento
            </h4>

            <div className="form-grid-2" style={{ marginTop: 18 }}>
              <label className="form-field">
                <span className="t-caption form-label">Seu nome</span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ex.: Ana Paula"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="form-field">
                <span className="t-caption form-label">WhatsApp (opcional)</span>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
            </div>

            <div className="form-feedback" style={{ marginTop: 18 }}>
              <div className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
                RESUMO DA SUA TRIAGEM
              </div>
              <div className="t-body-sm">
                <div>1. {answers.objetivo || 'Avaliação geral bucomaxilofacial'}</div>
                {answers.sintomas && <div style={{ marginTop: 4 }}>2. {answers.sintomas}</div>}
                {answers.modalidade && <div style={{ marginTop: 4 }}>3. {answers.modalidade}</div>}
              </div>
            </div>
          </div>
        )}

        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <button
            type="button"
            className="btn-ghost"
            disabled={step === 0}
            style={{ opacity: step === 0 ? 0.35 : 1 }}
            onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
            Voltar
          </button>

          {isSummaryStep ? (
            <a
              href={buildWhatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              onClick={onClose}
            >
              Enviar avaliação no WhatsApp
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          ) : (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setStep((prev) => Math.min(prev + 1, questions.length))}
            >
              Pular etapa
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
