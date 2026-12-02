import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Preloader } from './shared/components/Preloader';
import { MagicCursor } from './shared/components/MagicCursor';
import { ROUTES } from './shared/utils/navigation';
import { PersonalPortfolioPage } from './websites/01-personal-portfolio';
import { BrandingServicesPage } from './websites/02-branding-services';
import { AboutUsPage } from './websites/03-about-us';
import { DesignStudioPage } from './websites/04-design-studio';
import { BrandingAgencyPage } from './websites/05-branding-agency';

export function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <MagicCursor />
      <Routes>
        <Route path="/" element={<PersonalPortfolioPage />} />
        <Route path={ROUTES.personalPortfolio} element={<PersonalPortfolioPage />} />
        <Route path="/index-personal-portfolio.html" element={<PersonalPortfolioPage />} />

        <Route path={ROUTES.brandingServices} element={<BrandingServicesPage />} />
        <Route path="/branding-services.html" element={<BrandingServicesPage />} />

        <Route path={ROUTES.aboutUs} element={<AboutUsPage />} />
        <Route path="/about-us.html" element={<AboutUsPage />} />

        <Route path={ROUTES.designStudio} element={<DesignStudioPage />} />
        <Route path="/design-studio" element={<DesignStudioPage />} />
        <Route path="/index-design-studio.html" element={<DesignStudioPage />} />

        <Route path={ROUTES.brandingAgency} element={<BrandingAgencyPage />} />
        <Route path="/branding-agency" element={<BrandingAgencyPage />} />
        <Route path="/index-branding-agency.html" element={<BrandingAgencyPage />} />

        <Route path="*" element={<Navigate to={ROUTES.personalPortfolio} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
