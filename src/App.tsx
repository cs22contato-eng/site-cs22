import { useEffect, useState } from 'react';
import { DiagnosticFooterSection } from './components/DiagnosticFooterSection';
import { HeroSection } from './components/HeroSection';
import { MarketingPlansSection } from './components/MarketingPlansSection';
import { Navbar } from './components/Navbar';
import { ProblemEcosystemSection } from './components/ProblemEcosystemSection';
import { ProcessAboutFaqSection } from './components/ProcessAboutFaqSection';
import { SystemsManagementSection } from './components/SystemsManagementSection';
import { TechnologyIntegrationSection } from './components/TechnologyIntegrationSection';
import { CS22_BRAND, CS22_TRACKING_CONFIG } from './config/siteConfig';
import { initializeConfiguredTrackers, trackCs22Event } from './utils/analytics';
import { DiagnosticNeedValue, getNeedLabel } from './utils/cs22Logic';

export default function App() {
  const [selectedNeed, setSelectedNeed] =
    useState<DiagnosticNeedValue>('diagnostico-geral');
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
  }, []);

  const navigateToDiagnostic = (
    need: DiagnosticNeedValue = 'diagnostico-geral',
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
    <div className="min-h-screen bg-white text-[#25282B]">
      <Navbar
        onRequestDiagnostic={(origin) =>
          navigateToDiagnostic('diagnostico-geral', origin)
        }
      />

      <main>
        <HeroSection
          onStartDiagnostic={(origin) =>
            navigateToDiagnostic('diagnostico-geral', origin)
          }
        />

        <ProblemEcosystemSection />

        <MarketingPlansSection onSelectNeed={navigateToDiagnostic} />

        <SystemsManagementSection onSelectNeed={navigateToDiagnostic} />

        <TechnologyIntegrationSection onSelectNeed={navigateToDiagnostic} />

        <ProcessAboutFaqSection />

        <DiagnosticFooterSection
          selectedNeed={selectedNeed}
          selectionTimestamp={selectionTimestamp}
        />
      </main>
    </div>
  );
}
