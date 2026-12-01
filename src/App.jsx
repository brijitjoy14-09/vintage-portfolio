
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Hobbies from './components/Hobbies';
import Skills from './components/skills';
import Contact from './components/contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Hobbies />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
