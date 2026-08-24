import Preloader from './components/Preloader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Philosophy from './components/Philosophy.jsx';
import SystemCards from './components/SystemCards.jsx';
import SystemFlow from './components/SystemFlow.jsx';
import Compare from './components/Compare.jsx';
import BuilderMindset from './components/BuilderMindset.jsx';
import FAQ from './components/FAQ.jsx';
import FoundingClients from './components/FoundingClients.jsx';
import ChatShowcase from './components/ChatShowcase.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <SystemCards />
        <SystemFlow />
        <Compare />
        <BuilderMindset />
        <FAQ />
        <FoundingClients />
        <ChatShowcase />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
