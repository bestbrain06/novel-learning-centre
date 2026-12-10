import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import Services from "./components/Services";
import Activities from "./components/Activities";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Services />
        <Activities />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
    </>
  );
}
