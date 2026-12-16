import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle, Check } from 'lucide-react';
import {
  ProcedureCategory,
  ProcedureItem,
  SITE_CONTENT,
} from './data/siteContent';
import { Navbar } from './components/Navbar';
import { BrandMark } from './components/BrandMark';
import { AnimatedCounter } from './components/AnimatedCounter';
import { ProcedureModal } from './components/ProcedureModal';
import { QuizModal } from './components/QuizModal';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'dark'
        : 'light';
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCategory, setSelectedCategory] = useState<ProcedureCategory>('Todos');
  const [activeProcedure, setActiveProcedure] = useState<ProcedureItem | null>(null);
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizInitialTopic, setQuizInitialTopic] = useState<string | undefined>(undefined);

  // Privacy preference banner (modeled on pro-bs.med.br)
  const [privacyVisible, setPrivacyVisible] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('alinhaface-privacy');
    } catch {
      return true;
    }
  });

  // Contact form state
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    profile: '',
    interest: '',
    message: '',
    consent: false,
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Theme sync
  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      if (next === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('alinhaface-theme', next);
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  // Scroll-spy for floating nav active white pill
  useEffect(() => {
    const sectionIds = SITE_CONTENT.nav.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredProcedures = useMemo(() => {
    if (selectedCategory === 'Todos') return SITE_CONTENT.procedures;
    return SITE_CONTENT.procedures.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const openQuiz = (topic?: string) => {
    setQuizInitialTopic(topic);
    setQuizOpen(true);
  };

  const handlePaymentAction = (interestLabel: string) => {
    setFormState((prev) => ({ ...prev, interest: interestLabel }));
    const contactEl = document.getElementById('contato');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrivacyChoice = (choice: 'essential' | 'all') => {
    try {
      localStorage.setItem('alinhaface-privacy', choice);
    } catch {
      // ignore
    }
    setPrivacyVisible(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const buildFormWhatsappHref = () => {
    const summary = [
      'Olá! Enviei uma solicitação pelo formulário do site Alinha Face:',
      formState.name ? `• Nome: ${formState.name}` : '',
      formState.phone ? `• WhatsApp: ${formState.phone}` : '',
      formState.email ? `• E-mail: ${formState.email}` : '',
      formState.profile ? `• Perfil: ${formState.profile}` : '',
      formState.interest ? `• Interesse: ${formState.interest}` : '',
      formState.message ? `• Mensagem: ${formState.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${SITE_CONTENT.brand.whatsappNumber}?text=${encodeURIComponent(summary)}`;
  };

  const currentJourney = SITE_CONTENT.journey.steps[activeJourneyStep];
  const marqueeLoop = [...SITE_CONTENT.marquee, ...SITE_CONTENT.marquee];

  return (
    <>
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenQuiz={() => openQuiz()}
      />

      <main>
        {/* ================================================================
            1. HERO — Centered Fraunces 350 Display + Isometric Showcase
            ================================================================ */}
        <section id="hero" className="hero-section">
          <div className="container hero-inner">
            <span className="mono-badge">{SITE_CONTENT.hero.badge}</span>

            <h1 className="t-hero-display hero-headline">
              {SITE_CONTENT.hero.headlineBefore}{' '}
              <em>{SITE_CONTENT.hero.headlineItalic}</em>{' '}
              {SITE_CONTENT.hero.headlineAfter}
            </h1>

            <p className="t-lead hero-lead">{SITE_CONTENT.hero.lead}</p>

            <div className="hero-ctas">
              <button
                type="button"
                className="btn-primary"
                onClick={() => openQuiz()}
              >
                {SITE_CONTENT.hero.primaryCta}
                <ArrowRight size={15} strokeWidth={1.75} />
              </button>
              <a href="#procedimentos" className="btn-secondary">
                {SITE_CONTENT.hero.secondaryCta}
              </a>
            </div>

            {/* Isometric Editorial Centerpiece */}
            <div className="hero-visual-stage">
              <div className="hero-visual-well">
                <img
                  src={SITE_CONTENT.hero.heroImage}
                  alt={SITE_CONTENT.hero.heroImageAlt}
                  className="hero-art-img"
                />
              </div>

              <div className="hero-badges-row">
                {SITE_CONTENT.hero.narrativeSteps.map((step) => (
                  <div key={step.code} className="hero-step-tile">
                    <span className="t-body-sm">{step.label}</span>
                    <span className="t-mono-label hero-step-meta">{step.code}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Two Trust Cards (Pro-BS floating credential cadence in DESIGN.md cards) */}
            <div className="hero-trust-strip">
              {SITE_CONTENT.hero.trustBadges.map((badge) => (
                <div key={badge.code} className="surface-card hero-trust-card">
                  <div>
                    <div className="t-title-md">{badge.label}</div>
                    <div className="t-caption hero-trust-sub">{badge.sub}</div>
                  </div>
                  <span className="mono-badge">{badge.code}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            MARQUEE — Continuous Specialties Strip
            ================================================================ */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-inner">
            <div className="marquee-capsule">
              <div className="marquee-track">
                {marqueeLoop.map((item, idx) => (
                  <span key={`${item}-${idx}`} className="marquee-item t-mono-label">
                    <span>{item}</span>
                    <span className="marquee-sep">✦</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            2. QUEM SOMOS / MANIFESTO + 3 ANIMATED METRICS (Pro-BS #sobre)
            ================================================================ */}
        <section id="sobre" className="page-section">
          <div className="container">
            <div className="manifesto-head">
              <span className="mono-badge">{SITE_CONTENT.about.eyebrow}</span>
              <h2 className="t-display-md manifesto-copy">
                {SITE_CONTENT.about.statementMain}{' '}
                <span className="manifesto-muted">{SITE_CONTENT.about.statementMuted}</span>
              </h2>
            </div>

            <div className="metrics-grid">
              {SITE_CONTENT.about.metrics.map((metric) => (
                <div key={metric.label} className="surface-card metric-card">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                  <p className="t-body-sm metric-label">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            3. PROCEDIMENTOS — Filterable 3-Col Grid (DESIGN.md card-3)
            ================================================================ */}
        <section id="procedimentos" className="page-section">
          <div className="container">
            <div className="section-header-row">
              <div className="section-header-copy">
                <span className="mono-badge">{SITE_CONTENT.proceduresSection.eyebrow}</span>
                <h2 className="t-display-md section-header-title">
                  {SITE_CONTENT.proceduresSection.title}
                </h2>
                <p className="t-body section-header-sub">
                  {SITE_CONTENT.proceduresSection.subtitle}
                </p>
              </div>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => openQuiz()}
              >
                Não sabe qual é o seu caso?
                <ArrowRight size={15} strokeWidth={1.75} />
              </button>
            </div>

            <div
              className="filter-bar"
              role="tablist"
              aria-label="Filtrar procedimentos por área"
            >
              {SITE_CONTENT.proceduresSection.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="procedures-grid">
              {filteredProcedures.map((proc) => (
                <button
                  key={proc.id}
                  type="button"
                  className="surface-card procedure-card"
                  onClick={() => setActiveProcedure(proc)}
                >
                  <div className="procedure-well">
                    <img src={proc.image} alt={proc.imageAlt} loading="lazy" />
                  </div>

                  <div className="procedure-content">
                    <div className="procedure-meta-row">
                      <span className="mono-badge">{proc.code}</span>
                      <span className="t-mono-label procedure-category-text">
                        {proc.category}
                      </span>
                    </div>

                    <h3 className="t-title-md procedure-title">{proc.title}</h3>
                    <p className="t-body-sm procedure-body">{proc.summary}</p>

                    <div className="procedure-footer">
                      <span className="t-mono-label">{proc.subtitle}</span>
                      <ArrowRight size={16} strokeWidth={1.75} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            4. MÉTODO / JORNADA CLÍNICA (DESIGN.md card-2 Split Showcase)
            ================================================================ */}
        <section className="page-section" aria-labelledby="journey-heading">
          <div className="container">
            <div className="section-header-copy">
              <span className="mono-badge">{SITE_CONTENT.journey.eyebrow}</span>
              <h2 id="journey-heading" className="t-display-md section-header-title">
                {SITE_CONTENT.journey.title}
              </h2>
              <p className="t-body section-header-sub">{SITE_CONTENT.journey.subtitle}</p>
            </div>

            <div className="journey-grid">
              <div className="journey-steps" role="tablist" aria-label="Etapas da jornada">
                {SITE_CONTENT.journey.steps.map((step, idx) => (
                  <button
                    key={step.code}
                    type="button"
                    role="tab"
                    aria-selected={activeJourneyStep === idx}
                    className={`journey-step-card ${activeJourneyStep === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveJourneyStep(idx)}
                  >
                    <span className="mono-badge">{step.code}</span>
                    <h3 className="t-title-md journey-step-title">{step.title}</h3>
                    <p className="t-body-sm journey-step-body">{step.description}</p>
                  </button>
                ))}
              </div>

              <div className="journey-media-panel">
                <img
                  src={SITE_CONTENT.journey.image}
                  alt={SITE_CONTENT.journey.imageAlt}
                  loading="lazy"
                />
                <div className="journey-floating-dock">
                  <div className="journey-floating-card">
                    <div>
                      <span className="t-mono-label" style={{ color: 'var(--color-muted)' }}>
                        {currentJourney.meta}
                      </span>
                      <div className="t-body" style={{ marginTop: 4 }}>
                        {currentJourney.deliverable}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => openQuiz(currentJourney.title)}
                    >
                      Agendar avaliação
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. DIFERENCIAIS — Sticky Left + 4 Numbered Cards (Pro-BS #diferenciais)
            ================================================================ */}
        <section id="diferenciais" className="page-section">
          <div className="container">
            <div className="diff-layout">
              <div className="diff-sticky">
                <span className="mono-badge">{SITE_CONTENT.differentials.eyebrow}</span>
                <h2 className="t-display-md diff-title">
                  {SITE_CONTENT.differentials.title}
                </h2>
                <p className="t-body diff-desc">
                  {SITE_CONTENT.differentials.description}
                </p>
                <div className="diff-cta-wrap">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => openQuiz()}
                  >
                    {SITE_CONTENT.differentials.ctaLabel}
                    <ArrowRight size={15} strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <div className="diff-cards">
                {SITE_CONTENT.differentials.items.map((item) => (
                  <article key={item.number} className="surface-card diff-card">
                    <span className="t-mono-lg diff-num">{item.number}</span>
                    <div>
                      <h3 className="t-title-md">{item.title}</h3>
                      <p className="t-body diff-card-body">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="values-bar" aria-label="Valores clínicos">
              {SITE_CONTENT.differentials.values.map((val) => (
                <span key={val} className="mono-badge">
                  {val}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            6. FORMAS DE PAGAMENTO — Alinha Face Real Modalities (DESIGN.md card)
            ================================================================ */}
        <section id="pagamentos" className="page-section">
          <div className="container">
            <div className="section-header-copy">
              <span className="mono-badge">{SITE_CONTENT.payments.eyebrow}</span>
              <h2 className="t-display-md section-header-title">
                {SITE_CONTENT.payments.title}
              </h2>
              <p className="t-body section-header-sub">
                {SITE_CONTENT.payments.subtitle}
              </p>
            </div>

            <div className="payments-grid">
              {SITE_CONTENT.payments.options.map((opt) => (
                <article key={opt.id} className="surface-card payment-card">
                  <span className="mono-badge" style={{ alignSelf: 'flex-start' }}>
                    {opt.code}
                  </span>
                  <h3 className="t-title-md payment-title">{opt.title}</h3>
                  <div className="t-caption payment-subtitle">{opt.subtitle}</div>
                  <p className="t-body-sm payment-body">{opt.description}</p>

                  <div className="payment-tags">
                    {opt.tags.map((tag) => (
                      <span key={tag} className="mono-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn-secondary payment-cta"
                    onClick={() =>
                      handlePaymentAction('Consulta sobre Convênio / Pacotes 48x')
                    }
                  >
                    {opt.ctaLabel}
                    <ArrowRight size={15} strokeWidth={1.75} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            7. DEPOIMENTOS — Alinha Face Real Patient Quotes
            ================================================================ */}
        <section id="depoimentos" className="page-section">
          <div className="container">
            <div className="section-header-copy">
              <span className="mono-badge">{SITE_CONTENT.testimonials.eyebrow}</span>
              <h2 className="t-display-md section-header-title">
                {SITE_CONTENT.testimonials.title}
              </h2>
            </div>

            <div className="testimonials-grid">
              {SITE_CONTENT.testimonials.items.map((item) => (
                <blockquote key={item.id} className="surface-card testimonial-card" style={{ margin: 0 }}>
                  <div>
                    <span className="mono-badge">{item.procedure}</span>
                    <p className="t-title-md testimonial-quote">“{item.quote}”</p>
                  </div>

                  <footer className="testimonial-meta">
                    <span className="t-body-sm testimonial-author">{item.author}</span>
                    <span className="t-mono-label testimonial-year">{item.year}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            8. CONTATO — Pro-BS 2-Col Institutional Info + Structured Form
            ================================================================ */}
        <section id="contato" className="page-section">
          <div className="container">
            <div className="contact-grid">
              <div>
                <span className="mono-badge">{SITE_CONTENT.contact.eyebrow}</span>
                <h2 className="t-display-md contact-title">
                  {SITE_CONTENT.contact.title}
                </h2>
                <p className="t-body contact-desc">
                  {SITE_CONTENT.contact.description}
                </p>

                <div className="contact-info-list">
                  <div className="contact-info-row">
                    <span className="t-mono-label contact-info-label">WhatsApp</span>
                    <a
                      href={SITE_CONTENT.brand.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t-body inline-link"
                    >
                      {SITE_CONTENT.brand.whatsappDisplay}
                    </a>
                  </div>

                  <div className="contact-info-row">
                    <span className="t-mono-label contact-info-label">Instagram</span>
                    <a
                      href={SITE_CONTENT.brand.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t-body inline-link"
                    >
                      {SITE_CONTENT.brand.instagramHandle}
                    </a>
                  </div>

                  <div className="contact-info-row">
                    <span className="t-mono-label contact-info-label">E-mail</span>
                    <a
                      href={`mailto:${SITE_CONTENT.brand.emailPrimary}`}
                      className="t-body inline-link"
                    >
                      {SITE_CONTENT.brand.emailPrimary}
                    </a>
                  </div>

                  <div className="contact-info-row">
                    <span className="t-mono-label contact-info-label">Endereço</span>
                    <div className="t-body-sm">
                      <div>{SITE_CONTENT.brand.addressLine1}</div>
                      <div style={{ color: 'var(--color-muted)' }}>
                        {SITE_CONTENT.brand.addressLine2}
                      </div>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <span className="t-mono-label contact-info-label">Horário</span>
                    <span className="t-body-sm">{SITE_CONTENT.brand.hours}</span>
                  </div>
                </div>
              </div>

              <div className="surface-card contact-form-card">
                {formSubmitted ? (
                  <div className="form-feedback">
                    <span className="mono-badge" style={{ alignSelf: 'flex-start' }}>
                      <Check size={14} strokeWidth={1.75} />
                      Solicitação preparada
                    </span>
                    <h3 className="t-title-md">
                      Obrigado, {formState.name || 'paciente'}.
                    </h3>
                    <p className="t-body-sm" style={{ color: 'var(--color-muted)' }}>
                      Seus dados foram organizados. Você pode finalizar o envio diretamente
                      pelo WhatsApp oficial da Alinha Face para atendimento imediato.
                    </p>
                    <div className="form-actions-row" style={{ marginTop: 8 }}>
                      <a
                        href={buildFormWhatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        Enviar agora pelo WhatsApp
                        <ArrowUpRight size={15} strokeWidth={1.75} />
                      </a>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setFormSubmitted(false)}
                      >
                        Editar dados
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="form-stack" onSubmit={handleFormSubmit}>
                    <div className="form-grid-2">
                      <label className="form-field">
                        <span className="t-caption form-label">Nome*</span>
                        <input
                          type="text"
                          required
                          className="form-input"
                          placeholder="Seu nome completo"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, name: e.target.value }))
                          }
                        />
                      </label>
                      <label className="form-field">
                        <span className="t-caption form-label">Telefone / WhatsApp*</span>
                        <input
                          type="tel"
                          required
                          className="form-input"
                          placeholder="(11) 99999-9999"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, phone: e.target.value }))
                          }
                        />
                      </label>
                    </div>

                    <div className="form-grid-2">
                      <label className="form-field">
                        <span className="t-caption form-label">E-mail*</span>
                        <input
                          type="email"
                          required
                          className="form-input"
                          placeholder="voce@email.com"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, email: e.target.value }))
                          }
                        />
                      </label>
                      <label className="form-field">
                        <span className="t-caption form-label">Seu perfil</span>
                        <select
                          className="form-select"
                          value={formState.profile}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, profile: e.target.value }))
                          }
                        >
                          <option value="">Selecione</option>
                          {SITE_CONTENT.contact.profiles.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="form-field">
                      <span className="t-caption form-label">Procedimento de interesse</span>
                      <select
                        className="form-select"
                        value={formState.interest}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, interest: e.target.value }))
                        }
                      >
                        <option value="">Selecione</option>
                        {SITE_CONTENT.contact.interestOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="form-field">
                      <span className="t-caption form-label">Mensagem</span>
                      <textarea
                        className="form-textarea"
                        placeholder="Conte brevemente sobre seus sintomas, convênio ou dúvida..."
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, message: e.target.value }))
                        }
                      />
                    </label>

                    <label className="form-checkbox-row t-caption">
                      <input
                        type="checkbox"
                        required
                        checked={formState.consent}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, consent: e.target.checked }))
                        }
                      />
                      <span>
                        Concordo com o uso dos meus dados exclusivamente para retorno de
                        contato clínico e administrativo pela equipe Alinha Face.
                      </span>
                    </label>

                    <div className="form-actions-row">
                      <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                        Enviar mensagem
                        <ArrowRight size={15} strokeWidth={1.75} />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================================================================
          FOOTER — DESIGN.md 2-Column Editorial Footer (max-width 1080px)
          ================================================================== */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-columns">
            <div className="footer-statement-col">
              <p className="t-footer-statement">{SITE_CONTENT.footer.statement}</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => openQuiz()}
              >
                {SITE_CONTENT.footer.ctaLabel}
                <ArrowRight size={15} strokeWidth={1.75} />
              </button>
            </div>

            <div className="footer-link-groups">
              {SITE_CONTENT.footer.columns.map((col) => (
                <div key={col.heading}>
                  <div className="t-caption footer-col-heading">{col.heading}</div>
                  <ul className="footer-link-list">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="footer-link"
                          target={'external' in link && link.external ? '_blank' : undefined}
                          rel={
                            'external' in link && link.external
                              ? 'noopener noreferrer'
                              : undefined
                          }
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <a href="#hero" className="footer-brand-mark">
              <BrandMark size={28} />
              <span className="t-wordmark">
                {SITE_CONTENT.brand.first}{' '}
                <span className="nav-logo-second">{SITE_CONTENT.brand.second}</span>
              </span>
            </a>

            <div className="t-mono-label footer-legal">
              <span>{SITE_CONTENT.brand.legalLine}</span>
              <span className="footer-legal-muted">{SITE_CONTENT.brand.croNote}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action (Restrained monochrome DESIGN.md style) */}
      <a
        href={SITE_CONTENT.brand.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Falar pelo WhatsApp da Alinha Face"
      >
        <MessageCircle size={18} strokeWidth={1.75} />
        <span className="whatsapp-fab-label">WhatsApp</span>
      </a>

      {/* Dismissible Privacy Preferences Card (Pro-BS reference, DESIGN.md card) */}
      {privacyVisible && (
        <aside className="privacy-card" aria-label="Preferências de privacidade">
          <span className="mono-badge" style={{ alignSelf: 'flex-start' }}>
            PRIVACIDADE
          </span>
          <p className="t-caption" style={{ color: 'var(--color-muted)' }}>
            Este site não usa cookies de publicidade. Guardamos apenas a sua preferência
            de tema e escolha de privacidade neste navegador.
          </p>
          <div className="privacy-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => handlePrivacyChoice('essential')}
            >
              Só essencial
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => handlePrivacyChoice('all')}
            >
              Entendi
            </button>
          </div>
        </aside>
      )}

      {/* Modals */}
      <ProcedureModal
        procedure={activeProcedure}
        onClose={() => setActiveProcedure(null)}
        onRequestEvaluation={(title) => {
          setActiveProcedure(null);
          openQuiz(title);
        }}
      />

      <QuizModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        initialTopic={quizInitialTopic}
      />
    </>
  );
}

export default App;
