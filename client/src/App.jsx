import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';
import Placeholder from './pages/Placeholder.jsx';
import Industries from './pages/Industries.jsx';
import Portfolio from './pages/Portfolio.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/about" element={<Placeholder title="About Grolane" />} />
          <Route path="/services" element={<Placeholder title="Services" />} /> */}

          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />

          {/* <Route path="/industries" element={<Placeholder title="Industries & Solutions" />} />
          <Route path="/portfolio" element={<Placeholder title="Our Work" />} /> */}
          <Route path="/industries" element={<Industries />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Placeholder title="Privacy Policy" />} />
          <Route path="/terms-and-conditions" element={<Placeholder title="Terms & Conditions" />} />
          <Route path="*" element={<Placeholder title="Page not found" />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
