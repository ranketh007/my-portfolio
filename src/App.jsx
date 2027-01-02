import { useEffect } from "react";
import Header from "./Header"
import Footer from "./Footer";
import About from "./About";
import Skills from "./Skills";
import Edu from "./Education";
import Projects from "./Projects";
import Contact from "./Contact";

function App() {
  useEffect(() => {
    if('scrollRestoration' in window.history){
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0,0)
  }, []);
  return(
    <>
    <Header />

    <main>
    <About />
    <Skills />
    <Projects/>
    <Edu />
    <Contact />
    </main>
    
    <Footer />
    </>
  );
}

export default App
