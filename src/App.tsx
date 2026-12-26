import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Opportunities from '@/components/Opportunities';
import Projects from '@/components/Projects';
import Events from '@/components/Events';
import FriendsZone from '@/components/FriendsZone';
import Dashboard from '@/components/Dashboard';
import AiAssistant from '@/components/AiAssistant';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { AiPanelProvider } from '@/context/AiPanelContext';

export default function App() {
  return (
    <AiPanelProvider>
      <div className="min-h-screen overflow-x-clip bg-navy-950">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Opportunities />
          <Projects />
          <Events />
          <FriendsZone />
          <Dashboard />
          <AiAssistant />
          <Contact />
        </main>
        <Footer />
      </div>
    </AiPanelProvider>
  );
}
