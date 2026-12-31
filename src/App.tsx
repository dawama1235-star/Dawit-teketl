/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import {
  Briefcase,
  Home,
  LayoutDashboard,
  MessageSquarePlus,
  Phone,
  Shield,
} from 'lucide-react';
import { BrandMark, ErrorBoundary, OfflineBanner } from './components/BrandMark';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './lib/i18n';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortalPage } from './pages/PortalPage';
import { RequestPage } from './pages/RequestPage';
import { ServicesPage } from './pages/ServicesPage';
import type { AppRoute, LanguageCode, ServiceType } from './types';

function AppShell() {
  const { isAdmin, user } = useAuth();
  const [route, setRoute] = useState<AppRoute>('home');
  const [preselectedService, setPreselectedService] = useState<ServiceType>('website');
  const [lang, setLang] = useState<LanguageCode>(() => {
    try {
      const saved = window.localStorage.getItem('dns_creative_lang');
      if (saved === 'en' || saved === 'am' || saved === 'om') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      window.localStorage.setItem('dns_creative_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const navigate = (target: AppRoute) => {
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceRequest = (svc: ServiceType) => {
    setPreselectedService(svc);
    navigate('request');
  };

  const desktopLinks: { id: AppRoute; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'portal', label: t.nav.portal },
    { id: 'contact', label: t.nav.contact },
  ];
  if (isAdmin) {
    desktopLinks.push({ id: 'admin', label: t.nav.admin });
  }

  const mobileTabs: { id: AppRoute; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'services', label: t.nav.services, icon: Briefcase },
    { id: 'request', label: t.nav.request, icon: MessageSquarePlus },
    { id: 'portal', label: t.nav.portal, icon: LayoutDashboard },
    isAdmin
      ? { id: 'admin', label: t.nav.admin, icon: Shield }
      : { id: 'contact', label: t.nav.contact, icon: Phone },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-[#FAFAFA]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#262626] bg-[#0A0A0A]/92 backdrop-blur-md lg:h-16">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-lg font-extrabold tracking-tight text-[#FAFAFA] whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            DNS <span className="text-[#FF5A00]">Creative</span>
          </button>

          {/* Zone 2: 4–5 single-line nav links (desktop) */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {desktopLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigate(link.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  route === link.id
                    ? 'text-[#FF5A00]'
                    : 'text-[#A3A3A3] hover:text-[#FAFAFA]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigate(user ? 'request' : 'portal')}
              className="min-h-[38px] rounded-xl bg-[#FF5A00] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF7024] whitespace-nowrap shrink-0"
            >
              {user ? t.nav.startProject : t.nav.signIn}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 lg:pb-0">
        {route === 'home' && (
          <HomePage
            t={t}
            lang={lang}
            onLangChange={setLang}
            onNavigate={navigate}
            onSelectServiceRequest={handleSelectServiceRequest}
          />
        )}
        {route === 'services' && (
          <ServicesPage t={t} onSelectServiceRequest={handleSelectServiceRequest} />
        )}
        {route === 'request' && (
          <RequestPage
            t={t}
            lang={lang}
            preselectedService={preselectedService}
            onNavigate={navigate}
          />
        )}
        {route === 'portal' && (
          <PortalPage t={t} lang={lang} onLangChange={setLang} onNavigate={navigate} />
        )}
        {route === 'admin' && <AdminPage t={t} lang={lang} />}
        {route === 'contact' && <ContactPage t={t} />}
      </main>

      {/* Clean Footer */}
      <footer className="hidden border-t border-[#262626] bg-[#0A0A0A] py-8 lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-8 text-xs text-[#A3A3A3]">
          <div className="flex items-center gap-3">
            <BrandMark size={24} />
            <span>{t.common.allRights}</span>
          </div>
          <div className="flex items-center gap-5">
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`transition-colors ${
                  lang === opt.code ? 'font-semibold text-[#FF5A00]' : 'hover:text-[#FAFAFA]'
                }`}
              >
                {opt.native}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Android Thumb-Zone Bottom Tab Bar (56px top + 60px bottom = ~13.7% on 844px mobile viewport) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#262626] bg-[#0A0A0A]/95 backdrop-blur-md pb-safe lg:hidden"
      >
        <div className="grid h-15 grid-cols-5 items-center">
          {mobileTabs.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors ${
                  active ? 'text-[#FF5A00]' : 'text-[#A3A3A3]'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="max-w-[68px] truncate text-[10px] font-medium tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineBanner message={t.common.offlineBanner} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
