import { useEffect, useState } from 'react';
import { DiagnosticFooterSection } from './components/DiagnosticFooterSection';
import { MarketingPlansSection } from './components/MarketingPlansSection';
import { Navbar } from './components/Navbar';
import { CS22_BRAND, CS22_TRACKING_CONFIG } from './config/siteConfig';
import { initializeConfiguredTrackers, trackCs22Event } from './utils/analytics';
import { DiagnosticNeedValue, getNeedLabel } from './utils/cs22Logic';

const PATH_SECTION_MAP: Record<string, string> = {
  '/marketing': 'inicio',
  '/marketing-e-presenca-digital': 'inicio',
  '/servicos': 'marketing-servicos',
  '/planos': 'marketing-planos',
  '/como-funciona': 'como-funciona',
  '/faq': 'marketing-faq',
  '/contato': 'contato',
};

export default function App() {
  const [selectedNeed, setSelectedNeed] =
    useState<DiagnosticNeedValue>('marketing-diagnostico-geral');
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);

  useEffect(() => {
    document.title = CS22_BRAND.title;

    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;

    if (CS22_TRACKING_CONFIG.searchConsoleToken) {
      let gscMeta = document.querySelector<HTMLMetaElement>(
        'meta[name="google-site-verification"]',
      );
      if (!gscMeta) {
        gscMeta = document.createElement('meta');
        gscMeta.name = 'google-site-verification';
        document.head.appendChild(gscMeta);
      }
      gscMeta.content = CS22_TRACKING_CONFIG.searchConsoleToken;
    }

    initializeConfiguredTrackers();

    const targetId = PATH_SECTION_MAP[window.location.pathname.toLowerCase()];
    if (targetId) {
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, []);

  const navigateToDiagnostic = (
    need: DiagnosticNeedValue = 'marketing-diagnostico-geral',
    origin = 'cta',
  ) => {
    setSelectedNeed(need);
    setSelectionTimestamp(Date.now());
    trackCs22Event('diagnostic_request', origin, getNeedLabel(need));

    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('diag-name');
      nameInput?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F7] text-[#292B2D]">
      <Navbar
        onRequestDiagnostic={(origin) =>
          navigateToDiagnostic('marketing-diagnostico-geral', origin)
        }
      />

      <main>
        <MarketingPlansSection onSelectNeed={navigateToDiagnostic} />

        <DiagnosticFooterSection
          selectedNeed={selectedNeed}
          selectionTimestamp={selectionTimestamp}
        />
      </main>
    </div>
  );
}
