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
    <div className="min-h-screen p-0">
      <Navbar />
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

      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
