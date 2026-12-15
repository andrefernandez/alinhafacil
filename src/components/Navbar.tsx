import React, { useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenQuiz: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onOpenQuiz,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="nav-wrapper" aria-label="Navegação principal">
        <div className="nav-capsule">
          <a href="#hero" className="nav-logo" onClick={handleNavClick}>
            <BrandMark size={22} />
            <span className="t-wordmark">
              {SITE_CONTENT.brand.first}{' '}
              <span className="nav-logo-second">{SITE_CONTENT.brand.second}</span>
            </span>
          </a>

          <div className="nav-links" role="menubar">
            {SITE_CONTENT.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                role="menuitem"
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            >
              {theme === 'dark' ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
            </button>

            <button
              type="button"
              className="btn-primary nav-cta-compact"
              onClick={onOpenQuiz}
            >
              Avaliação
            </button>

            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-label="Menu de navegação">
          {SITE_CONTENT.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%', marginTop: 8 }}
            onClick={() => {
              setMobileOpen(false);
              onOpenQuiz();
            }}
          >
            Iniciar avaliação gratuita
          </button>
        </div>
      )}
    </>
  );
};
