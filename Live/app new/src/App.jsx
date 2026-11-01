import { Route, Routes } from 'react-router-dom';
import Preloader from './components/Preloader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Divisions from './components/Divisions.jsx';
import Philosophy from './components/Philosophy.jsx';
import SystemCards from './components/SystemCards.jsx';
import SelectedWork from './components/SelectedWork.jsx';
import Compare from './components/Compare.jsx';
import FAQ from './components/FAQ.jsx';
import FoundingClients from './components/FoundingClients.jsx';
import ChatShowcase from './components/ChatShowcase.jsx';
import About from './components/About.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';
import ServicePage from './components/ServicePage.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import { SITE } from './content.js';
import { usePageMeta } from './usePageMeta.js';

function HomePage() {
  usePageMeta({
    title: SITE.title,
    description: SITE.description,
    path: '/',
  });

  return (
    <main>
      <Hero />
      <Divisions />
      <Philosophy />
      <SystemCards />
      <SelectedWork />
      <Compare />
      <FAQ />
      <FoundingClients />
      <ChatShowcase />
      <About />
      <FinalCTA />
    </main>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Preloader />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
      </Routes>
      <Footer />
    </>
  );
}
