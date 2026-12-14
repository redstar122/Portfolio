import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import CreativeWork from './components/CreativeWork.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Tools from './components/Tools.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [filter, setFilter] = useState('all');
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <CreativeWork filter={filter} setFilter={setFilter} />
        <Projects />
        <About />
        <Services onFilter={setFilter} />
        <Experience />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
