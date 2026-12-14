import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Roadside from './components/Roadside';
import Geography from './components/Geography';
import Steps from './components/Steps';
import Gallery from './components/Gallery';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';

import RekvizityPage from './pages/RekvizityPage';
import ScrollToTop from './components/ScrollToTop';
import MobileCallBar from './components/MobileCallBar';

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col" id="top">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Pricing />
        <Roadside />
        <Geography />
        <Steps />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop /> 
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rekvizity" element={<RekvizityPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;