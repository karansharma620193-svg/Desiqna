import { Navbar } from './components/navbar/NavBar';

import HeroSection from './components/heroSection/HeroSection';
import Contact from './components/contact/Contact';
import {BrowserRouter as Router ,Route, Routes } from 'react-router-dom';
import About from './components/about/About';
import Curriculum from './components/Curriculum/Curriculum';
import ScrollToTop from './components/ArrowScroll/Arrow';
import Archiver from './components/Archvier/Archiver';
import Footer from './components/footer/Footer';
import { useEffect } from 'react';
import Details from './components/Details/Detail';
import NotFound from './components/NotFound/NotFound';

const App = () => {
 useEffect(() => {
    const version = "1.0.2"; // change this whenever you deploy

    const storedVersion = localStorage.getItem("app_version");

    if (storedVersion !== version) {
      localStorage.setItem("app_version", version);
      window.location.reload(true);
    }
  }, []);

  return (
    <>
    <Router>


    <Navbar/>
    <Routes>
      <Route path='/' element={<HeroSection/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path="/Curriculum" element={<Curriculum/>}/>
      <Route path="/achiver" element={<Archiver/>}/>
       <Route path="/Details" element={<Details/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    

    <Footer/>
    <div className='fixed bottom-0 left-[90%]'>

    {/* <ScrollToTop/> */}
    </div>
    </Router>

    </>
  )
}

export default App