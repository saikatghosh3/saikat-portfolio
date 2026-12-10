import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Loader } from './components/Loader';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollToTop1 } from './components/ScrollToTop1';
import { ChatBot } from './components/chatbot';
import { Home } from './pages/Home';
import { SkillsPage } from './pages/SkillsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { EducationPage} from './pages/EducationPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';


export function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="min-h-screen page-bg">
        <AnimatePresence>{loading && <Loader />}</AnimatePresence>
        <Navbar />
        <ScrollToTop1 />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<ProjectDetailsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
        <ScrollToTop />
        <ChatBot />
      </div>
    </Router>
  );
}