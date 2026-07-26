import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Main from './components/Main';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Reveal from './components/Reveal';

function App() {
  return (
    <div className="min-h-screen p-0 selection:bg-[#e85d3d]/20 selection:text-[#e85d3d]">
      <Navbar />
      
      <div className="relative z-10">
        <Reveal>
          <Main />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </div>

      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
