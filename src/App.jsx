import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import WhatsAppFab from './components/layout/WhatsAppFab.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Therapies from './sections/Therapies.jsx';
import Pranic from './sections/Pranic.jsx';
import WhyChoose from './sections/WhyChoose.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Therapies />
        <Pranic />
        <WhyChoose />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
