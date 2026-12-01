import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Preloader } from './components/shell/Preloader';
import { MagicCursor } from './components/shell/MagicCursor';
import { PersonalPortfolioPage } from './pages/PersonalPortfolioPage';
import { BrandingServicesPage } from './pages/BrandingServicesPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { DesignStudioPage } from './pages/DesignStudioPage';
import { BrandingAgencyPage } from './pages/BrandingAgencyPage';
import { ROUTES } from './data/navigation';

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
