import Loader from "../../components/Loader";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Stats from "../../components/Stats";
import About from "../../components/About";
import Marquee from "../../components/Marquee";
import Projects from "../../components/Projects";
import Gallery from "../../components/Gallery";
import Experience from "../../components/Experience";
import Quote from "../../components/Quote";
import Services from "../../components/Services";
import Process from "../../components/Process";
import CTA from "../../components/Cta";
import Footer from "../../components/Footer";
import Testimonials from "../../components/Testimonials";
import WhatsAppButton from "../../components/whatsappbutton";
import ContactForm from "../../components/Contactform";
import PageTransition from "../../components/Pagetransition";
import Cursor from "../../components/Cursor";

export default function Home() {
  return (
    <PageTransition>
      <Cursor />
      <Loader />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Marquee />
      <Projects />
      <Gallery />
      <Experience />
      <Quote />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </PageTransition>
  );
}