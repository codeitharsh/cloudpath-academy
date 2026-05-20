import './styles/globals.css';
import Navbar        from './components/Navbar';
import Footer        from './components/Footer';
import Hero          from './sections/Hero';
import WhyUs         from './sections/WhyUs';
import Roadmap       from './sections/Roadmap';
import Certifications from './sections/Certifications';
import Curriculum    from './sections/Curriculum';
import Projects      from './sections/Projects';
import Instructor    from './sections/Instructor';
import Outcomes      from './sections/Outcomes';
import Testimonials  from './sections/Testimonials';
import Pricing       from './sections/Pricing';
import FAQ           from './sections/FAQ';
import Contact       from './sections/Contact';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Roadmap />
        <Certifications />
        <Curriculum />
        <Projects />
        <Instructor />
        <Outcomes />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}