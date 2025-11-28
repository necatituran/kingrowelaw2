import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Awards from './components/Awards';
import PracticeAreas from './components/PracticeAreas';
import About from './components/About';
import Stats from './components/Stats';
import ServiceAreas from './components/ServiceAreas';
import Testimonials from './components/Testimonials';
import WhyChooseUs from './components/WhyChooseUs';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Awards />
        <PracticeAreas />
        <About />
        <Stats />
        <ServiceAreas />
        <WhyChooseUs />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;