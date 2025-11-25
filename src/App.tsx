import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Widgets from './components/Widgets';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-x-hidden">
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="relative z-10">
        <Hero />
        <About />
        <Widgets />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
